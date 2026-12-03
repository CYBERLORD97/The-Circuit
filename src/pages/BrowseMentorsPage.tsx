import React, { useMemo, useState } from 'react';
import { Check, ChevronDown, Search } from 'lucide-react';
import { useCircuit } from '../context/CircuitContext';
import { MepField } from '../types/circuit';
import { MentorCard } from '../components/MentorCard';

type SortMode = 'recommended' | 'experience' | 'availability';

export const BrowseMentorsPage: React.FC = () => {
  const {
    mentors,
    selectedFieldFilter,
    setSelectedFieldFilter,
    searchQuery,
    setSearchQuery,
    setRoute,
  } = useCircuit();

  const [sortBy, setSortBy] = useState<SortMode>('recommended');

  const approvedMentors = useMemo(
    () => mentors.filter((m) => m.status === 'approved'),
    [mentors]
  );

  const filteredMentors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = approvedMentors.filter((m) => {
      const matchesField =
        selectedFieldFilter === 'All' || m.field === selectedFieldFilter;
      const matchesSearch =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.role.toLowerCase().includes(q) ||
        m.employer.toLowerCase().includes(q) ||
        m.city.toLowerCase().includes(q) ||
        m.specialties.some((s) => s.toLowerCase().includes(q));
      return matchesField && matchesSearch;
    });

    if (sortBy === 'experience') {
      return [...list].sort((a, b) => b.yearsExperience - a.yearsExperience);
    }
    if (sortBy === 'availability') {
      return [...list].sort(
        (a, b) =>
          b.maxStudents - b.activeStudents - (a.maxStudents - a.activeStudents)
      );
    }
    return list;
  }, [approvedMentors, selectedFieldFilter, searchQuery, sortBy]);

  const filters: Array<{ label: string; value: MepField | 'All' }> = [
    { label: 'All fields', value: 'All' },
    { label: 'Mechanical', value: 'Mechanical' },
    { label: 'Electrical', value: 'Electrical' },
    { label: 'Plumbing', value: 'Plumbing' },
  ];

  return (
    <div className="bg-[#FAFAF7] min-h-[75vh] pb-16">
      {/* Dark #141414 Page Header */}
      <section className="bg-[#141414] text-white pt-8 pb-14">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[13px] text-[#9A9A92]">
            <button
              type="button"
              onClick={() => setRoute('discover')}
              className="hover:text-white cursor-pointer"
            >
              Home
            </button>
            <span className="mx-2">›</span>
            <span className="text-[#D8D8D0]">Explore mentors</span>
          </p>

          <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#FFD52B] mt-6">
            FIND SOMEONE WHO GETS IT
          </p>

          <h1 className="font-display text-[38px] sm:text-[48px] font-bold tracking-[-0.03em] text-white mt-2 leading-tight">
            Find your <span className="yellow-underline text-white">mentor.</span>
          </h1>

          <p className="text-[15.5px] sm:text-[16.5px] text-[#A9A9A0] mt-3 max-w-[600px]">
            Real MEP professionals, ready to help you figure out what comes next.
          </p>
        </div>
      </section>

      {/* Main Content with Overlapping Search Bar */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 -mt-7">
        {/* Search Input */}
        <div className="bg-white border-2 border-[#FFD52B] rounded-[4px] px-4 h-[54px] flex items-center gap-3 shadow-md">
          <Search className="w-4 h-4 text-[#72726A] shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search mentors, skills, or companies"
            className="w-full bg-transparent text-[14.5px] text-[#141414] placeholder:text-[#888880] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="text-[12px] font-semibold text-[#72726A] hover:text-[#141414] cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>

        {/* Discipline Chips & Sort Row */}
        <div className="mt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#72726A] mr-1">
              DISCIPLINE
            </span>
            {filters.map((f) => {
              const active = selectedFieldFilter === f.value;
              return (
                <button
                  key={f.value}
                  type="button"
                  onClick={() => setSelectedFieldFilter(f.value)}
                  className={`px-4 py-2 rounded-[4px] text-[13px] font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#141414] text-white font-bold'
                      : 'bg-white border border-[#E6E6DF] text-[#45453E] hover:border-[#141414]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-4">
            <p className="text-[13.5px] text-[#5A5A53]">
              <span className="font-bold text-[#141414]">{filteredMentors.length}</span>{' '}
              mentor{filteredMentors.length === 1 ? '' : 's'} ready to share what they know
            </p>

            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortMode)}
                aria-label="Sort mentors"
                className="appearance-none bg-white border border-[#E6E6DF] rounded-[4px] pl-3.5 pr-8 py-2 text-[13px] font-semibold text-[#141414] focus:outline-none cursor-pointer"
              >
                <option value="recommended">Recommended</option>
                <option value="experience">Most experienced</option>
                <option value="availability">Open spots first</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-[#72726A] pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>
        </div>

        {/* Mentor Card Grid */}
        {filteredMentors.length === 0 ? (
          <div className="mt-10 bg-white border border-[#E6E6DF] rounded-[4px] p-10 text-center">
            <p className="font-display text-[20px] font-bold text-[#141414]">
              No mentors match that filter yet.
            </p>
            <p className="text-[14px] text-[#5A5A53] mt-1">
              Try clearing your search or switching back to All fields.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedFieldFilter('All');
                setSearchQuery('');
              }}
              className="mt-5 inline-flex items-center px-4 py-2.5 bg-[#FFD52B] text-[#141414] font-bold text-[13px] rounded-[4px] cursor-pointer"
            >
              Show all mentors
            </button>
          </div>
        ) : (
          <div className="mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMentors.map((mentor) => (
              <MentorCard key={mentor.id} mentor={mentor} />
            ))}
          </div>
        )}

        {/* Verification Reassurance Footer Banner (matching desktop-discover.svg) */}
        <div className="mt-10 bg-[#FFF5BF] border border-[#E6D68A] rounded-[4px] px-5 py-4 flex items-start sm:items-center gap-3.5">
          <span className="w-6 h-6 rounded-[3px] bg-[#141414] text-[#FFD52B] flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
            <Check className="w-3.5 h-3.5 stroke-[2.8]" />
          </span>
          <p className="text-[13.5px] text-[#141414]">
            <span className="font-bold">Every mentor is reviewed by our team.</span>{' '}
            <span className="text-[#45453E]">
              Profiles are checked before they’re visible to students.
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};
