import { Program } from '@/interfaces/program.interface';
import { StudentForm } from '@/components/students/StudentForm';
//import { DeleteClubButton } from '@/components/clubs/DeleteClubButton';
import { getProgram, getPrograms } from '@/lib/program-api';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react'

export async function generateStaticParams() {
  const programs: Program[] = await getPrograms();
  return programs.map((program) => ({ id: program.id }));
}

export async function generateMetadata({ params }: PageProps<"/programs/[id]">): Promise<Metadata> {
  const { id } = await params;
  const program = await getProgram(id);

  if (!program) return { title: "Programa no encontrado" };

  return { title: program.name, description: `Detalle de ${program.name}` };
}

// TODO Reto 2: detalle del programa con sus estudiantes, generateMetadata y notFound()
async function ProgramDetail({ params }: Pick<PageProps<"/programs/[id]">, "params">) {
  const { id } = await params;
  const program = await getProgram(id);

  if (!program) notFound();

  const students = program.students ?? [];

  return (
    <article className='space-y-3'>
      <h1 className='text-2xl font-bold'>{program.name}</h1>
      <p>Código: {program.code}</p>
      <p>Creditos: {program.credits}</p>

      <h2 className='font-bold text-xl'>Miembros</h2>
      {students.length > 0 ? (
        <ul>
          {students.map((student) => (
            <li key={student.id}>
              {student.name} ({student.email})
            </li>
          ))}
        </ul>
      ) : (
        <p>Este programa no tiene estudiantes</p>
      )}

    </article>
  )
}

export default function ProgramDetailPage({ params }: PageProps<"/programs/[id]">) {
  return (
    <Suspense fallback={<p>Cargando programa...</p>}>
      <ProgramDetail params={params} />
    </Suspense>
  )
}
