import React from 'react';

const Resume = () => {
    return (
        <div id="resume-container" className="hidden fixed inset-0 z-[-1] bg-white text-black p-12 overflow-auto print:block print:relative print:z-50 print:p-0">
            <div className="max-w-[800px] mx-auto bg-white p-8 shadow-sm">
                {/* Header */}
                <header className="border-b-2 border-sky-500 pb-6 mb-8 flex justify-between items-end">
                    <div>
                        <h1 className="text-4xl font-bold text-slate-900 mb-1">RAJ GOYAL</h1>
                        <p className="text-sky-600 font-semibold tracking-wide">Frontend / Full-Stack Developer</p>
                    </div>
                    <div className="text-right text-sm text-slate-600">
                        <p>rajg50103@gmail.com</p>
                        <p>+91 96308-24016</p>
                        <p>github.com/rajg1412</p>
                    </div>
                </header>

                <div className="grid grid-cols-3 gap-10">
                    {/* Left Column */}
                    <div className="col-span-1 border-r border-slate-100 pr-8">
                        <section className="mb-8">
                            <h2 className="text-lg font-bold border-b border-sky-500/30 mb-4 pb-1">TECHNICAL SKILLS</h2>
                            <div className="space-y-4">
                                <div>
                                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-tighter mb-2">Frontend</h3>
                                    <p className="text-sm">React, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS</p>
                                </div>
                                <div>
                                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-tighter mb-2">Backend</h3>
                                    <p className="text-sm">Node.js, Express, MongoDB, REST APIs</p>
                                </div>
                                <div>
                                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-tighter mb-2">Programming</h3>
                                    <p className="text-sm">Java, C++, Data Structures & Algorithms</p>
                                </div>
                            </div>
                        </section>

                        <section className="mb-8">
                            <h2 className="text-lg font-bold border-b border-sky-500/30 mb-4 pb-1">EDUCATION</h2>
                            <div>
                                <h3 className="text-sm font-bold">B.Tech in CS</h3>
                                <p className="text-sm">GL Bajaj Group of Institutions</p>
                                <p className="text-xs text-slate-500">CGPA: 7.7/10</p>
                            </div>
                        </section>

                        <section>
                            <h2 className="text-lg font-bold border-b border-sky-500/30 mb-4 pb-1">ACHIEVEMENTS</h2>
                            <ul className="text-sm space-y-2 list-disc ml-4">
                                <li>NPTEL Certified in Java & DSA</li>
                                <li>3rd Place in GL Bajaj Hackathon</li>
                                <li>Placement Coordinator</li>
                            </ul>
                        </section>
                    </div>

                    {/* Right Column */}
                    <div className="col-span-2">
                        <section className="mb-8">
                            <h2 className="text-lg font-bold border-b border-sky-500/30 mb-4 pb-1 uppercase">Work Experience</h2>
                            <div>
                                <div className="flex justify-between items-baseline mb-1">
                                    <h3 className="font-bold text-slate-900">Frontend Developer Intern</h3>
                                    <span className="text-xs text-slate-500">Mar 2025 - Jul 2025</span>
                                </div>
                                <p className="text-sky-600 font-medium text-sm mb-3">Hostel Sathi</p>
                                <ul className="text-sm space-y-2 list-disc ml-4 text-slate-700">
                                    <li>Delivered 20+ modular React UI components adopted across multiple production screens.</li>
                                    <li>Integrated frontend features with 10+ REST API endpoints to support listings and service requests.</li>
                                    <li>Optimized component rendering and state updates, improving average page load time by 25%.</li>
                                    <li>Collaborated with cross-functional teams to resolve UI issues across 4 production releases.</li>
                                </ul>
                            </div>
                        </section>

                        <section>
                            <h2 className="text-lg font-bold border-b border-sky-500/30 mb-4 pb-1 uppercase">Key Projects</h2>
                            <div className="space-y-4">
                                <div>
                                    <h3 className="font-bold text-slate-900">Skill Swap Platform</h3>
                                    <p className="text-sm text-slate-700 italic mb-1">React, Node.js, MongoDB</p>
                                    <p className="text-sm text-slate-600">Platform for skill exchange with structured swap workflows and JWT security.</p>
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-900">CA Consultant Service App</h3>
                                    <p className="text-sm text-slate-700 italic mb-1">React, API Integration, Formik</p>
                                    <p className="text-sm text-slate-600">Service app for GST compliance with 15+ validated form workflows.</p>
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-900">Job Tracker Web App</h3>
                                    <p className="text-sm text-slate-700 italic mb-1">React, Responsive Design, State Mgmt</p>
                                    <p className="text-sm text-slate-600">Responsive career management dashboard for tracking application status.</p>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Resume;
