type Stat = { value: string; label: string };

export default function Stats({ items, note }: { items: Stat[]; note?: string }) {
  return (
    <div className="flex flex-col gap-2">
      <dl className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {items.map((item) => (
          <div key={item.label} className="flex flex-col-reverse justify-end">
            <dt className="text-sm leading-5 text-gray-400">{item.label}</dt>
            <dd className="text-2xl md:text-3xl font-bold">{item.value}</dd>
          </div>
        ))}
      </dl>
      {note && <p className="text-xs leading-5 text-gray-400">{note}</p>}
    </div>
  );
}
