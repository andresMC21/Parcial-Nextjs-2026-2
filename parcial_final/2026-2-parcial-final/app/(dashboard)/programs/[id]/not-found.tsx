// TODO Reto 2: mensaje "Programa no encontrado" y un link para volver a /programs

import Link from "next/link";

export default function ProgramNotFound() {
  return (
    <>
      <p>Programa no encontrado</p>
      <Link href={`/programs`} className='font-semibold text-blue-600 hover:underline'>
        <p className="font-semibold text-lg">Volver a programas</p>
      </Link>
    </>
  )
}
