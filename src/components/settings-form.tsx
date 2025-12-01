"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function SettingsForm() {
  return (
    <form className="space-y-4 max-w-4xl">
      <div>
        <Label htmlFor="name" className="text-xs text-accent font-medium mb-2 block">
          Name
        </Label>
        <Input id="name" type="text" defaultValue="User Random" className="h-12 bg-white rounded-sm" />
      </div>

      <div>
        <Label htmlFor="password" className="text-xs text-accent font-medium mb-2 block">
          Password
        </Label>
        <Input
          id="password"
          type="password"
          placeholder="Enter password"
          defaultValue=''
          className="h-12 bg-white rounded-sm"
        />
        <p className="text-xs text-gray-500 mt-2">Your password is between 4 and 12 characters</p>
      </div>
    <div className="flex md:justify-end">
       <Button
        type="submit"
        className="cursor-pointer bg-primary hover:bg-primary/90 text-white px-8 w-64 rounded-sm"
      >
        Save
      </Button>
    </div>
     
    </form>
  )
}
