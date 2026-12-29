import type { Service } from "@/lib/services"
import { serviceTime } from "@/lib/prices"

export function PriceTable({ items }: { items: Service[] }) {
  return (
    <table className="mt-6 w-full text-left">
      <thead>
        <tr className="border-b border-primary/20 text-sm text-muted-foreground">
          <th scope="col" className="py-3 pr-4 font-medium">Služba</th>
          <th scope="col" className="py-3 pr-4 font-medium">Čas</th>
          <th scope="col" className="py-3 text-right font-medium">Cena</th>
        </tr>
      </thead>
      <tbody>
        {items.map((item) => (
          <tr key={item.title} className="border-b border-primary/10 align-top">
            <th scope="row" className="py-4 pr-4 font-medium text-black dark:text-white">
              {item.title}
              {item.description && (
                <span className="mt-1 block text-sm font-normal leading-relaxed text-muted-foreground">
                  {item.description}
                </span>
              )}
            </th>
            <td className="whitespace-nowrap py-4 pr-4 text-sm leading-6 text-muted-foreground">{serviceTime(item.title)}</td>
            <td className="whitespace-nowrap py-4 text-right font-medium text-black dark:text-white">{item.price}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
