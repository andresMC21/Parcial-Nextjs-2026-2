// TODO Reto 1: lista de programas con busqueda (?q=) y paginacion (?page=)
// Puedes reutilizar SearchInput, Paginator y paginate() de lib/student-list.ts

import { Section } from '@/components/Section'
import { ProgramTable } from '@/components/programs/ProgramTable'
import { Program } from '@/interfaces/program.interface';
import { filterPrograms, paginate } from '@/lib/program-list';
import { connection } from 'next/server';
import { Suspense } from 'react';
import { getPrograms } from '@/lib/program-api';
import { Paginator } from '@/components/Paginator';
import { SearchInput } from '@/components/SearchInput';

const PAGE_SIZE = 6;

async function ProgramResult({ searchParams }: Pick<PageProps<"/programs">, "searchParams">) {
  const { q, page } = await searchParams;
  const term = typeof q === "string" ? q : "";

  const programList: Program[] = await getPrograms();
  await connection();

  const refinedList = filterPrograms(programList, term);
  const { programs, current, totalPages, total } = paginate(refinedList, Number(page) || 1, PAGE_SIZE);

  return (
    <>
      <p className='text-xs text-gray-500'>Actualizado el {new Date().toISOString()}</p>
      {
        programs.length > 0 ? (
          <ProgramTable programs={programs} />
        ) : (
          <p className='rounded-lg bg-white p-6 text-center text-slate-500'>No se encontraron programas con {term}</p>
        )}
      <footer className='flex flex-wrap items-center justify-between gap-3'>
        <p className='text-sm text-slate-500'>{total} programas</p>
        <Paginator
          basePath='/programs'
          page={current}
          totalPages={totalPages}
          params={term ? { q: term } : {}}
        />
      </footer>
    </>
  )

}


export default function ProgramPage({ searchParams }: PageProps<"/programs">) {

  return (
    <Section id="programs" title="Programas">
      <Suspense>
        <SearchInput placeholder='Busca por nombre o código' label='Search programs' />
      </Suspense>
      <Suspense fallback={<p className='text-2xl text-gray-500'>Cargando programas...</p>}>
        <ProgramResult searchParams={searchParams} />
      </Suspense>
    </Section>
  )
}


