import { useEffect, useState } from "react";

const JobListings = () => {
  const [jobListings, setJobListings] = useState([]);
  const [filters, setFilters] = useState([]);

  
  const addFilter = (tag) => {
    if (!filters.includes(tag)) {
      setFilters([...filters, tag]);
    }
  };


  const removeFilter = (tag) => {
    setFilters(filters.filter((f) => f !== tag));
  };

 
  const clearFilters = () => {
    setFilters([]);
  };

  useEffect(() => {
    const fetchJobListings = async () => {
      try {
        const res = await fetch("/data.json");
        const data = await res.json();
        setJobListings(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchJobListings();
  }, []);


  const filteredJobs =
    filters.length === 0
      ? jobListings
      : jobListings.filter((job) =>
          filters.every((f) =>
            [job.role, job.level, ...job.languages, ...job.tools].includes(f)
          )
        );

  return (
    <div>
    
      <header>
        <img
          src="/images/bg-header-desktop.svg"
          alt="Header background"
          className="w-full"
        />
      </header>

    
      {filters.length > 0 && (
        <div className="bg-white mb-6 p-4 rounded-xl shadow flex gap-3 max-w-6xl mx-auto">
          {filters.map((tag, index) => (
            <span
              key={index}
              className="flex items-center gap-2 bg-teal-100 text-teal-600 px-3 py-1 rounded-md text-sm font-mono"
            >
              {tag}
              <img
                src="/images/icon-remove.svg"
                alt="Remove"
                className="w-4 h-4 cursor-pointer"
                onClick={() => removeFilter(tag)}
              />
            </span>
          ))}

          <button
            onClick={clearFilters}
            className="ml-auto text-sm font-bold text-gray-500 hover:text-black cursor-pointer"
          >
            Clear
          </button>
        </div>
      )}

   
      <main className="bg-gray-100 py-10">
        <div className="max-w-6xl mx-auto px-4">
          {filteredJobs.map((job) => (
            <div
              key={job.id}
              className={`bg-white mb-6 p-6 rounded-xl shadow-lg border-l-4 ${
                job.featured ? "border-teal-600" : "border-transparent"
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            
                <div className="flex gap-4">
                  <img
                    src={job.logo}
                    alt={job.company}
                    className="w-14 h-14 md:w-20 md:h-20"
                  />
                  <div>
                    <div className="flex items-center gap-3">
                      <p className="text-teal-600 font-bold">{job.company}</p>
                      {job.new && (
                        <span className="bg-teal-600 text-white text-sm px-2 py-1 rounded-full">
                          NEW!
                        </span>
                      )}
                      {job.featured && (
                        <span className="bg-black text-white text-sm px-2 py-1 rounded-full">
                          FEATURED
                        </span>
                      )}
                    </div>
                    <p className="font-bold text-lg mt-2 hover:text-teal-600 cursor-pointer">
                      {job.position}
                    </p>
                    <div className="flex gap-4 text-gray-500 text-sm mt-2">
                      <span>{job.postedAt}</span>
                      <span>{job.contract}</span>
                      <span>{job.location}</span>
                    </div>
                  </div>
                </div>

              
                <div className="flex flex-wrap gap-3 justify-end">
                
                  <span
                    onClick={() => addFilter(job.role)}
                    className="bg-teal-100 text-teal-600 px-3 py-1 rounded-md text-sm font-mono cursor-pointer"
                  >
                    {job.role}
                  </span>

                
                  <span
                    onClick={() => addFilter(job.level)}
                    className="bg-teal-100 text-teal-600 px-3 py-1 rounded-md text-sm font-mono cursor-pointer"
                  >
                    {job.level}
                  </span>

                
                  {job.languages.map((language, index) => (
                    <span
                      key={index}
                      onClick={() => addFilter(language)}
                      className="bg-teal-100 text-teal-600 px-3 py-1 rounded-md text-sm font-mono cursor-pointer"
                    >
                      {language}
                    </span>
                  ))}

                
                  {job.tools.map((tool, index) => (
                    <span
                      key={index}
                      onClick={() => addFilter(tool)}
                      className="bg-teal-100 text-teal-600 px-3 py-1 rounded-md text-sm font-mono cursor-pointer"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default JobListings;
