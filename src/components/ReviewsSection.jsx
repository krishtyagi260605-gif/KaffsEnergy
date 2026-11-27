import React, { useState } from 'react';
import { Star, Check, MessageSquare, X } from './Icons';

const INITIAL_REVIEWS = [
  {
    id: 'rev-1',
    author: 'Rohan Malhotra',
    location: 'Bengaluru',
    rating: 5,
    flavor: 'Cool Mint',
    content: 'Replaced my 3 PM office chai completely. Clears brain fog in 3 minutes without sugar crashes or bloated milk.',
  },
  {
    id: 'rev-2',
    author: 'Dr. Aditi Sharma',
    location: 'Mumbai',
    rating: 5,
    flavor: 'Cool Mint',
    content: 'Lifesaver during 14-hour hospital shifts. Dissolves smoothly on the tongue and keeps me sharp without upsetting my stomach.',
  },
  {
    id: 'rev-3',
    author: 'Aman Verma',
    location: 'Gurugram',
    rating: 5,
    flavor: 'Coffee Clash',
    content: 'Tastes like genuine roasted espresso without weird aftertastes. Keep a pack in my car center console for late highway drives.',
  },
  {
    id: 'rev-4',
    author: 'Sneha Pillai',
    location: 'Hyderabad',
    rating: 5,
    flavor: 'Cool Mint',
    content: 'Smooth calm focus while coding. Zero jittery hands compared to strong canned energy drinks.',
  },
  {
    id: 'rev-5',
    author: 'Devendra Rao',
    location: 'Ahmedabad',
    rating: 4,
    flavor: 'Coffee Clash',
    content: 'Great boost before evening gym workouts. Fits right in my wallet. Courier took 3 days to reach Gujarat, otherwise 5/5.',
  },
];

export default function ReviewsSection() {
  const [userReviews, setUserReviews] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('kaffs_user_reviews_v2');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) return parsed;
        }
      } catch (e) {}
    }
    return [];
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState('');

  const [formData, setFormData] = useState({
    author: '',
    location: '',
    rating: 5,
    flavor: 'Cool Mint',
    content: '',
  });

  // Display user-submitted reviews + base reviews, capped neatly to keep page compact & scannable
  const visibleReviews = [...userReviews, ...INITIAL_REVIEWS].slice(0, 5);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.author.trim() || !formData.content.trim()) return;

    const newReview = {
      id: `user-rev-${Date.now()}`,
      author: formData.author.trim(),
      location: formData.location.trim() || 'India',
      rating: Number(formData.rating) || 5,
      flavor: formData.flavor,
      content: formData.content.trim(),
    };

    const nextUserReviews = [newReview, ...userReviews];
    setUserReviews(nextUserReviews);

    try {
      localStorage.setItem('kaffs_user_reviews_v2', JSON.stringify(nextUserReviews));
    } catch (err) {}

    setSubmittedMessage('Your review has been added.');
    setFormData({
      author: '',
      location: '',
      rating: 5,
      flavor: 'Cool Mint',
      content: '',
    });

    setTimeout(() => {
      setIsModalOpen(false);
      setSubmittedMessage('');
    }, 1500);
  };

  return (
    <section
      id="reviews"
      className="scroll-mt-24 py-14 sm:py-20 px-4 sm:px-6 bg-white dark:bg-[#0C121B] text-[#0A121C] dark:text-slate-100 border-t border-slate-200/80 dark:border-white/[0.08] transition-colors duration-200"
    >
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Compact Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200/80 dark:border-white/[0.08]">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center gap-0.5 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-sm font-extrabold text-[#0A121C] dark:text-white">
                4.9 / 5
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                Verified Buyer Rating
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0A121C] dark:text-white">
              What Customers Are Saying
            </h2>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold bg-[#0A121C] text-white hover:bg-[#172436] dark:bg-[#4AD0EE] dark:text-[#0A121C] dark:hover:bg-[#6ad9f2] transition-all cursor-pointer shrink-0 self-start sm:self-auto"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Write a Review</span>
          </button>
        </div>

        {/* Simple 5-Review Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {visibleReviews.map((rev) => (
            <div
              key={rev.id}
              className="p-5 rounded-2xl bg-[#F7F9FB] dark:bg-[#111924] border border-slate-200/80 dark:border-white/[0.08] flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < rev.rating
                            ? 'fill-amber-400 text-amber-400'
                            : 'fill-slate-200 dark:fill-slate-700 text-slate-200 dark:text-slate-700'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white dark:bg-white/[0.06] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-white/10">
                    {rev.flavor}
                  </span>
                </div>

                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  "{rev.content}"
                </p>
              </div>

              <div className="pt-3 border-t border-slate-200/70 dark:border-white/[0.06] flex items-center justify-between text-[11px]">
                <span className="font-bold text-[#0A121C] dark:text-white truncate">
                  {rev.author}
                </span>
                <span className="text-slate-400 dark:text-slate-500 shrink-0">
                  {rev.location}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Simple Write a Review Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#111924] w-full max-w-md rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-white/10 relative">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-white bg-slate-100 dark:bg-white/10 cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-1 mb-5">
              <h3 className="text-lg font-extrabold text-[#0A121C] dark:text-white">
                Share Your Review
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Tell us how KAFF'S fits into your daily routine.
              </p>
            </div>

            {submittedMessage ? (
              <div className="py-8 text-center space-y-3">
                <div className="w-11 h-11 rounded-full bg-[#4AD0EE]/20 text-[#0E92B2] dark:text-[#4AD0EE] flex items-center justify-center mx-auto">
                  <Check className="w-5 h-5" />
                </div>
                <p className="text-sm font-bold text-[#0A121C] dark:text-white">
                  {submittedMessage}
                </p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-3.5 text-xs">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block">
                    Rating
                  </label>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setFormData({ ...formData, rating: star })}
                        className="p-0.5 cursor-pointer"
                      >
                        <Star
                          className={`w-6 h-6 ${
                            star <= formData.rating
                              ? 'fill-amber-400 text-amber-400'
                              : 'fill-slate-200 dark:fill-slate-700 text-slate-200 dark:text-slate-700'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    required
                    placeholder="Your Name *"
                    value={formData.author}
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                    className="px-3 py-2.5 rounded-xl border border-slate-300 dark:border-white/15 bg-slate-50 dark:bg-white/[0.04] text-[#0A121C] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0E92B2]"
                  />
                  <input
                    type="text"
                    placeholder="City (e.g. Pune)"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="px-3 py-2.5 rounded-xl border border-slate-300 dark:border-white/15 bg-slate-50 dark:bg-white/[0.04] text-[#0A121C] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0E92B2]"
                  />
                </div>

                <select
                  value={formData.flavor}
                  onChange={(e) => setFormData({ ...formData, flavor: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-white/15 bg-slate-50 dark:bg-white/[0.04] text-[#0A121C] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0E92B2]"
                >
                  <option value="Cool Mint">Cool Mint</option>
                  <option value="Coffee Clash">Coffee Clash</option>
                </select>

                <textarea
                  rows={3}
                  required
                  placeholder="How does it feel? *"
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-white/15 bg-slate-50 dark:bg-white/[0.04] text-[#0A121C] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0E92B2] resize-none"
                />

                <button
                  type="submit"
                  className="w-full py-3 rounded-full font-bold text-xs uppercase tracking-wider bg-[#0A121C] text-white dark:bg-[#4AD0EE] dark:text-[#0A121C] cursor-pointer"
                >
                  Post Review
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
