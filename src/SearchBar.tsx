interface SearchBarProps {
    search: string;
    setSearch: (value: string) => void;
}

export default function SearchBar({ search, setSearch }: SearchBarProps) {

    return (
        <div className="w-full">
            <input
            className="w-full rounded border border-gray-300 bg-white px-3 py-2 text-lg text-gray-900"
                value={search}
                placeholder="Search for a team..."
                onChange={e => setSearch(e.target.value)}
            />

        </div>
    );
}





