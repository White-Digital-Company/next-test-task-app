'use client';
import {
  DndContext,
  DragEndEvent,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { useEffect, useState } from 'react';
import { useGetTasks } from '@/queries';
import Column from '@/components/kanban/Column';
import { COLUMNS_TASK_STATUS } from '@/constants';



export default function KanbanBoard() {
  const { data = [], isLoading } = useGetTasks();
  const [columnsState, setColumnsState] = useState<Array<(string | null)[]>>([[], [], [], []]);

  const sensors = useSensors(
    useSensor(MouseSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 200,
        tolerance: 5,
      },
    }),
  );

  const updateColumnStructure = (columns: Array<(string | null)[]>) => {
    const newColumns = columns.map(col => [...col]);

    for (let i = 0; i < newColumns.length; i++) {
      const col = newColumns[i];

      while (col.length > 1 && col[col.length - 1] === null && col[col.length - 2] === null) {
        col.pop();
      }

      while (col.length < 3) {
        col.push(null);
      }

      if (col[col.length - 1] !== null) {
        col.push(null);
      }
    }

    return newColumns;
  };

  useEffect(() => {
    const newColumns: Array<(string | null)[]> = [[], [], [], []];

    data.forEach(task => {
      const colIdx = COLUMNS_TASK_STATUS.indexOf(task.status);
      if (colIdx !== -1) {
        newColumns[colIdx].push(task.id);
      }
    });

    const structuredColumns = updateColumnStructure(newColumns);

    setColumnsState(prev => {
      const hasChanges = JSON.stringify(prev) !== JSON.stringify(structuredColumns);
      return hasChanges ? structuredColumns : prev;
    });
  }, [data]);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) return;

    const [targetColIdx, targetCellIdx] = String(over.id).split('-').map(Number);
    const activeId = String(active.id);

    if (columnsState[targetColIdx][targetCellIdx] !== null) return;

    setColumnsState(prevColumns => {
      const newColumns = prevColumns.map((col, colIdx) =>
        col.map((taskId, cellIdx) => {
          if (taskId === activeId) {
            return null;
          }
          if (colIdx === targetColIdx && cellIdx === targetCellIdx) {
            return activeId;
          }
          return taskId;
        })
      );

      return updateColumnStructure(newColumns);
    });
  };

  return (
    <div>
      <DndContext  sensors={sensors} onDragEnd={handleDragEnd}>
        <div className="grid gap-6 grid-cols-[repeat(auto-fit,minmax(260px,1fr))]">
          {COLUMNS_TASK_STATUS.map((label, colIdx) => (
            <Column
              key={colIdx}
              title={label}
              colIdx={colIdx}
              taskIds={columnsState[colIdx]}
              tasks={data}
              isLoading={isLoading}
            />
          ))}
        </div>
      </DndContext>
    </div>
  );
}
