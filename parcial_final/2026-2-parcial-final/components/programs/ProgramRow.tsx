import { Program } from '@/interfaces/program.interface'
import Link from 'next/link';

export const ProgramRow = ({ program }: { program: Program }) => {
    return (
        <tr className="border-b border-slate-200 bg-slate-600">
            <td className='p-3'>
                <Link href={`/programs/${program.id}`} className='font-semibold text-blue-600 hover:underline'>
                    <p className="font-semibold text-lg">{program.name}</p>
                </Link>
            </td>
            <td className='p-3'>{program.code}</td>
            <td className='p-3'>{program.credits}</td>
        </tr>
    )
}
