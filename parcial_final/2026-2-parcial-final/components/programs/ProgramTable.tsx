import { Program } from "@/interfaces/program.interface"
import React from "react"
import { ProgramRow } from "./ProgramRow"

// TODO Reto 1: tabla con name (link al detalle), description y maxMembers
export const ProgramTable = ({ programs }: { programs: Program[] }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="bg-gray-800 text-white">
          <tr>
            <th className="p-3">Name</th>
            <th className="p-3">Code</th>
            <th className="p-3">Credits</th>
          </tr>
        </thead>
        <tbody>
          {programs ? programs.map((program) => (
            <ProgramRow key={program.id} program={program} />
          )) : ""}
        </tbody>
      </table>
    </div>
  )
}
