import React, { useState } from 'react';
import { CATEGORIES } from '../data';

export default function SubmitSiteModal({ onClose, onSubmit }) {
  const [formData, setFormData] = useState({
    title: '',
    url: '',
    category: 'Simulation',
    description: '',
    submitter_name: '',
  });

  const categories = CATEGORIES.filter(c => c !== "All");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-primary/80 backdrop-blur-md animate-fade-in overflow-y-auto" onClick={onClose}>
      <div className="bg-primary border border-accent/20 p-8 sm:p-10 rounded-2xl max-w-4xl w-full shadow-2xl relative transform transition-all my-8" onClick={e => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-6 right-6 text-accent/70 hover:text-accent transition-colors bg-primary/50 hover:bg-primary rounded-full p-1 z-10">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>
        
        <div className="mb-8">
          <h3 className="text-2xl md:text-3xl font-bold text-accent mb-2">Submit Site</h3>
          <div className="h-1 w-16 bg-accent/30 mb-4 rounded-full"></div>
          <p className="text-accent/70 font-medium text-sm md:text-base leading-relaxed">
            Found something mind-blowing? Drop the details below and we'll review it for the curated collection.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="flex flex-col md:flex-row gap-6 md:gap-8">
            <div className="flex flex-col gap-5 flex-1">
              <div>
                <label className="block text-accent/90 text-sm font-semibold mb-2">Website Title</label>
                <input required name="title" value={formData.title} onChange={handleChange} type="text" className="w-full bg-primary border border-accent/20 rounded-xl px-4 py-3 text-accent focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all font-medium placeholder-accent/30" placeholder="e.g. 100,000 Stars" />
              </div>
              
              <div>
                <label className="block text-accent/90 text-sm font-semibold mb-2">Website URL</label>
                <input required name="url" value={formData.url} onChange={handleChange} type="url" className="w-full bg-primary border border-accent/20 rounded-xl px-4 py-3 text-accent focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all font-medium placeholder-accent/30" placeholder="https://..." />
              </div>
              
              <div className="flex flex-col sm:flex-row gap-5">
                <div className="flex-1">
                  <label className="block text-accent/90 text-sm font-semibold mb-2">Category</label>
                  <select required name="category" value={formData.category} onChange={handleChange} className="w-full bg-primary border border-accent/20 rounded-xl px-4 py-3 text-accent focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all font-medium cursor-pointer">
                    {categories.map(cat => (
                      <option key={cat} value={cat} className="bg-primary">{cat}</option>
                    ))}
                  </select>
                </div>
                <div className="flex-1">
                  <label className="block text-accent/90 text-sm font-semibold mb-2">Your Name</label>
                  <input name="submitter_name" value={formData.submitter_name} onChange={handleChange} type="text" className="w-full bg-primary border border-accent/20 rounded-xl px-4 py-3 text-accent focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all font-medium placeholder-accent/30" placeholder="Dadang Kopling" />
                </div>
              </div>
            </div>

            <div className="flex-1 flex flex-col">
              <label className="block text-accent/90 text-sm font-semibold mb-2">Description</label>
              <textarea required name="description" value={formData.description} onChange={handleChange} className="w-full h-full min-h-[120px] bg-primary border border-accent/20 rounded-xl px-4 py-3 text-accent focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all font-medium resize-none placeholder-accent/30" placeholder="Why should people visit this site?"></textarea>
            </div>
          </div>
          
          <button type="submit" className="mt-4 w-full py-3.5 bg-accent text-primary font-bold text-base rounded-xl hover:bg-accent/90 transition-colors duration-200">
            Submit Now
          </button>
        </form>
      </div>
    </div>
  );
}
