"use client";

import { useState, useEffect, useRef } from "react";
import { Clock, MoreVertical } from "lucide-react";
import { useTasks } from "@/hooks/use-tasks";
import { Task as ApiTask } from "@/types/task";
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
  useDroppable,
} from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import {
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  status: "todo" | "inProgress" | "review" | "completed";
}

function formatDate(date: Date): { dayName: string; date: string } {
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  
  const dayName = days[date.getDay()];
  const day = date.getDate();
  const month = months[date.getMonth()];
  const year = date.getFullYear();
  
  return {
    dayName,
    date: `${day} ${month} ${year}`
  };
}

function formatDueDate(dateString: string): string {
  try {
    const date = new Date(dateString);
    const day = date.getDate();
    const months = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ];
    const month = months[date.getMonth()];
    return `${day} ${month}`;
  } catch {
    return dateString;
  }
}

function TaskCard({ task, isDragging }: { task: Task; isDragging?: boolean }) {
  const formattedDate = formatDueDate(task.dueDate);
  const isCompleted = task.status === "completed";
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="bg-white rounded-lg border border-gray-200 p-2.5 sm:p-3 md:p-3.5 lg:p-4 mb-2 sm:mb-3 shadow-sm cursor-grab active:cursor-grabbing"
    >
      <div className="flex items-start justify-between mb-1.5 sm:mb-2">
        <h3 className="pr-2 flex-1 text-xs sm:text-sm md:text-base" style={{ fontFamily: 'Poppins', fontWeight: 500, color: '#121212' }}>{task.title}</h3>
        <button className="text-gray-400 hover:text-gray-600 flex-shrink-0" onClick={(e) => e.stopPropagation()}>
          <MoreVertical className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </button>
      </div>
      <p className="text-xs sm:text-sm mb-2 sm:mb-3 line-clamp-2" style={{ fontFamily: 'Poppins', fontWeight: 400, color: '#12121299' }}>
        {task.description}
      </p>
      <div className="flex items-center justify-between gap-1.5 sm:gap-2">
        <div 
          className={`flex items-center gap-1 sm:gap-1.5 px-1.5 sm:px-2 py-0.5 sm:py-1 text-xs sm:text-sm ${
            isCompleted ? 'bg-gray-100' : ''
          }`}
          style={{ 
            fontFamily: 'Poppins', 
            fontWeight: 400,
            borderRadius: '4px',
            backgroundColor: isCompleted ? '#f3f4f6' : '#64C882'
          }}
        >
          <Clock className={`w-3 h-3 sm:w-3.5 sm:h-3.5 ${isCompleted ? 'text-gray-400' : 'text-white'}`} />
          <span className={isCompleted ? 'text-gray-400' : 'text-white'}>{formattedDate}</span>
        </div>
        <div className="flex -space-x-1.5 sm:-space-x-2">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="w-4 h-4 sm:w-5 sm:h-5 md:w-5.5 md:h-5.5 lg:w-6 lg:h-6 bg-gray-300 rounded-full border-2 border-white"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function EmptyTaskCard() {
  return (
    <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 sm:p-5 md:p-6 lg:p-8 mb-2 sm:mb-3 flex items-center justify-center min-h-[80px] sm:min-h-[90px] md:min-h-[100px] lg:min-h-[120px]">
      <div className="text-gray-400 text-xs sm:text-sm">Empty</div>
    </div>
  );
}

function KanbanColumn({
  title,
  count,
  tasks,
  maxEmptyCards = 2,
  status,
}: {
  title: string;
  count: number;
  tasks: Task[];
  maxEmptyCards?: number;
  status: "todo" | "inProgress" | "review" | "completed";
}) {
  const emptyCardsCount = Math.max(0, maxEmptyCards - tasks.length);
  const taskIds = tasks.map((task) => task.id);
  const { setNodeRef, isOver } = useDroppable({
    id: status,
    data: {
      status,
    },
  });

  return (
    <div className="w-full min-w-0">
      <h2 className="text-sm sm:text-base mb-3 sm:mb-4" style={{ fontFamily: 'Poppins', fontWeight: 500, color: '#121212' }}>
        {title} ({count})
      </h2>
      <SortableContext items={taskIds} strategy={verticalListSortingStrategy}>
        <div
          ref={setNodeRef}
          className={`space-y-2 sm:space-y-3 min-h-[200px] rounded-lg transition-colors ${
            isOver ? 'bg-green-50 border-2 border-green-200 border-dashed' : ''
          }`}
          data-status={status}
        >
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
          {Array.from({ length: emptyCardsCount }).map((_, index) => (
            <EmptyTaskCard key={`empty-${index}`} />
          ))}
        </div>
      </SortableContext>
    </div>
  );
}

export default function MyTasks() {
  const { data: apiTasks = [], isLoading, error } = useTasks();
  const { dayName, date: dateStr } = formatDate(new Date());
  const [tasks, setTasks] = useState<Task[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const isInitialized = useRef(false);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const statusMap: Record<string, "todo" | "inProgress" | "review" | "completed"> = {
    "todo": "todo",
    "in-progress": "inProgress",
    "inProgress": "inProgress",
    "review": "review",
    "completed": "completed",
  };

  useEffect(() => {
    if (isInitialized.current) return;
    
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
      try {
        const parsedTasks = JSON.parse(savedTasks);
        if (Array.isArray(parsedTasks) && parsedTasks.length > 0) {
          setTasks(parsedTasks);
          isInitialized.current = true;
          return;
        }
      } catch (e) {
      }
    }
    
    if (apiTasks.length > 0) {
      const mappedTasks: Task[] = apiTasks.map((apiTask: ApiTask) => ({
        id: apiTask.id,
        title: apiTask.title,
        description: apiTask.description,
        dueDate: apiTask.dueDate,
        status: apiTask.status,
      }));
      setTasks(mappedTasks);
      localStorage.setItem('tasks', JSON.stringify(mappedTasks));
      isInitialized.current = true;
    }
  }, [apiTasks]);

  useEffect(() => {
    if (!isInitialized.current || tasks.length === 0) return;
    
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-gray-500">Loading tasks...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-red-500">Error loading tasks. Please try again.</div>
      </div>
    );
  }

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);

    if (!over) return;

    const taskId = active.id as string;
    const overId = over.id as string;
    
    if (overId === taskId) return;

    const newStatus = statusMap[overId] || statusMap[over.data.current?.status];
    
    if (newStatus) {
      setTasks((prevTasks) => {
        const task = prevTasks.find(t => t.id === taskId);
        if (!task || task.status === newStatus) return prevTasks;
        
        return prevTasks.map((task) =>
          task.id === taskId ? { ...task, status: newStatus } : task
        );
      });
    }
  };

  const todoTasks = tasks.filter(t => t.status === "todo");
  const inProgressTasks = tasks.filter(t => t.status === "inProgress");
  const reviewTasks = tasks.filter(t => t.status === "review");
  const completedTasks = tasks.filter(t => t.status === "completed");

  const activeTask = activeId ? tasks.find(t => t.id === activeId) : null;

  return (
    <DndContext sensors={sensors} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <div className="flex h-screen bg-gray-50 w-full min-w-0">
        <div className="flex-1 overflow-auto p-3 sm:p-4 md:p-5 lg:p-6 xl:p-8 pt-14 md:pt-3 sm:pt-4 md:pt-5 lg:pt-6 xl:pt-8 w-full min-w-0">
          <div className="mb-4 sm:mb-5 md:mb-6 lg:mb-8 relative pr-12 md:pr-0">
            <h1 className="text-xl sm:text-2xl md:text-2.5xl lg:text-3xl mb-1" style={{ fontFamily: 'Poppins', fontWeight: 500, color: '#121212' }}>My Tasks</h1>
            <p className="text-xs sm:text-sm">
              <span style={{ fontFamily: 'Poppins', fontWeight: 400, color: '#64C882' }}>{dayName}</span>
              <span style={{ fontFamily: 'Poppins', fontWeight: 400, color: '#AAAAAA' }}>, {dateStr}</span>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-2.5 md:gap-2.5 lg:gap-4 xl:gap-6 pb-4 w-full min-w-0">
            <KanbanColumn
              title="To do"
              count={todoTasks.length}
              tasks={todoTasks}
              maxEmptyCards={0}
              status="todo"
            />
            <KanbanColumn
              title="In progress"
              count={inProgressTasks.length}
              tasks={inProgressTasks}
              maxEmptyCards={1}
              status="inProgress"
            />
            <KanbanColumn
              title="Review"
              count={reviewTasks.length}
              tasks={reviewTasks}
              maxEmptyCards={2}
              status="review"
            />
            <KanbanColumn
              title="Completed"
              count={completedTasks.length}
              tasks={completedTasks}
              maxEmptyCards={2}
              status="completed"
            />
          </div>
        </div>
      </div>
      <DragOverlay>
        {activeTask ? <TaskCard task={activeTask} isDragging /> : null}
      </DragOverlay>
    </DndContext>
  );
}