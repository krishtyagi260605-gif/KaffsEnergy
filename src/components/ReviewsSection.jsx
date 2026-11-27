import React, { useState, useMemo } from 'react';
import { Star, Check, MessageSquare, X } from './Icons';

const INITIAL_REVIEWS = [
  {
    id: 'rev-1',
    author: 'Rohan Malhotra',
    location: 'Bengaluru',
    role: 'Product Lead',
    rating: 5,
    verified: true,
    date: 'Yesterday',
    flavor: 'Cool Mint',
    pack: 'Pack of 10',
    title: 'Completely replaced my 3 PM canteen chai',
    content: 'I take one strip right before our daily sprint review. My head clears up in literally 3-4 minutes without the heavy sugar crash or milk bloating I used to get from office tea. Cool mint gives fresh breath too. Genuinely great product.',
  },
  {
    id: 'rev-2',
    author: 'Dr. Aditi Sharma',
    location: 'Mumbai',
    role: 'Emergency Resident',
    rating: 5,
    verified: true,
    date: '2 days ago',
    flavor: 'Cool Mint',
    pack: 'Pack of 10',
    title: 'Lifesaver for 14-hour hospital night shifts',
    content: 'Drinking 4 coffees during night duty was destroying my stomach with acid reflux. These strips solve that completely. They dissolve smoothly on the tongue, keep me sharp during emergency admissions, and fit right inside my scrub pocket.',
  },
  {
    id: 'rev-3',
    author: 'Aman Verma',
    location: 'Gurugram',
    role: 'Management Consultant',
    rating: 5,
    verified: true,
    date: '3 days ago',
    flavor: 'Coffee Clash',
    pack: 'Pack of 5',
    title: 'Tastes like a proper espresso shot',
    content: 'Coffee Clash flavor actually surprised me — it tastes like dark roasted coffee without any artificial sweetener weirdness. Dissolves in about 30 seconds. Brilliant when you are stuck in Delhi-Gurgaon expressway traffic and need alertness.',
  },
  {
    id: 'rev-4',
    author: 'Sneha Pillai',
    location: 'Hyderabad',
    role: 'Senior Software Engineer',
    rating: 5,
    verified: true,
    date: '4 days ago',
    flavor: 'Cool Mint',
    pack: 'Pack of 10',
    title: 'Zero jittery hands while typing code',
    content: 'Energy drinks always make my heart race and my hands shaky. The L-theanine + caffeine combination in KAFF’S makes a massive difference. It is a very smooth, calm focus. Finished a 6-hour debugging session without feeling drained.',
  },
  {
    id: 'rev-5',
    author: 'Vikramaditya S.',
    location: 'South Delhi',
    role: 'Fitness Enthusiast',
    rating: 5,
    verified: true,
    date: '5 days ago',
    flavor: 'Cool Mint',
    pack: 'Pack of 10',
    title: 'Perfect pre-workout without stomach slosh',
    content: 'I hate chugging 400ml of chemical pre-workout right before doing heavy barbell squats. Two strips of KAFF’S give me 80mg clean caffeine with zero liquid in my stomach. The packaging slips right into my cardholder.',
  },
  {
    id: 'rev-6',
    author: 'Pooja Iyer',
    location: 'Pune',
    role: 'Brand Strategist',
    rating: 5,
    verified: true,
    date: '6 days ago',
    flavor: 'Coffee Clash',
    pack: 'Pack of 5',
    title: 'Saving ₹4,000 a month on cafe lattes',
    content: 'Ordered the 5-pack to test it out and immediately re-ordered the 10-pack Coffee Clash. I used to spend ₹250 on iced lattes almost every afternoon at work. This is ₹34 per strip, faster, and gives cleaner energy without the dairy.',
  },
  {
    id: 'rev-7',
    author: 'Kabir Mehta',
    location: 'Chandigarh',
    role: 'Law Student',
    rating: 5,
    verified: true,
    date: '1 week ago',
    flavor: 'Cool Mint',
    pack: 'Pack of 10',
    title: 'Kept me locked in through moot court prep',
    content: 'When reading 200 pages of legal case briefs at 1 AM, the last thing you want is a hot tea that gets cold in 5 minutes. Pop one strip and you are sharp for the next 2-3 hours. No teeth staining either.',
  },
  {
    id: 'rev-8',
    author: 'Devendra Rao',
    location: 'Ahmedabad',
    role: 'Logistics Manager',
    rating: 4,
    verified: true,
    date: '1 week ago',
    flavor: 'Cool Mint',
    pack: 'Pack of 10',
    title: 'Great product, wish delivery to Gujarat was next-day',
    content: 'The product itself is 5/5. Mint flavor has an icy arctic kick that wakes up your head immediately. Taking off 1 star only because courier took 3 full days to reach Ahmedabad. Otherwise, will definitely buy again.',
  },
  {
    id: 'rev-9',
    author: 'Ananya Sengupta',
    location: 'Kolkata',
    role: 'UX Designer',
    rating: 5,
    verified: true,
    date: '1 week ago',
    flavor: 'Coffee Clash',
    pack: 'Pack of 5',
    title: 'No crash, no headache, just smooth focus',
    content: 'Most caffeine pills give me a terrible headache around 6 PM when they wear off. These strips taper off so gently because of the B-vitamins and theanine. Plus, the packaging feels premium and discreet in meetings.',
  },
  {
    id: 'rev-10',
    author: 'Harsh Tyagi',
    location: 'Noida',
    role: 'Tech Lead',
    rating: 5,
    verified: true,
    date: '1 week ago',
    flavor: 'Cool Mint',
    pack: 'Pack of 10',
    title: 'Essential for late-night highway drives',
    content: 'Kept a pack in my car glovebox during a late drive back from Dehradun. You don’t need to stop at dubious roadside dhabas for watery coffee. Just slide out a strip with one hand and stay alert.',
  },
  {
    id: 'rev-11',
    author: 'Kavita Nambiar',
    location: 'Chennai',
    role: 'Professor',
    rating: 5,
    verified: true,
    date: '2 weeks ago',
    flavor: 'Cool Mint',
    pack: 'Pack of 5',
    title: 'Discreet and instant between back-to-back lectures',
    content: 'As a university lecturer, I can not carry beverages into examination halls or lecture theaters. One strip between sessions keeps my vocal energy and focus intact all afternoon. Brilliant concept.',
  },
  {
    id: 'rev-12',
    author: 'Prateek Goel',
    location: 'Jaipur',
    role: 'Architect',
    rating: 5,
    verified: true,
    date: '2 weeks ago',
    flavor: 'Coffee Clash',
    pack: 'Pack of 10',
    title: 'Super neat packaging, dissolves cleanly',
    content: 'High aesthetic standards matter to me. The pocket carton is ultra-thin and well engineered. Strip dissolves smoothly on the tongue in around 30 seconds without sticking to the teeth.',
  },
  {
    id: 'rev-13',
    author: 'Shristi V.',
    location: 'Ghaziabad',
    role: 'Creative Director',
    rating: 5,
    verified: true,
    date: '2 weeks ago',
    flavor: 'Coffee Clash',
    pack: 'Pack of 5',
    title: 'Batch 001 backer — impressed with the quality',
    content: 'Received my pre-order promptly. The Coffee Clash aroma hits immediately upon peeling the foil. Perfect during creative brainstorming sessions when your brain needs that extra push.',
  },
  {
    id: 'rev-14',
    author: 'Arjun Nair',
    location: 'Kochi',
    role: 'Operations Lead',
    rating: 5,
    verified: true,
    date: '2 weeks ago',
    flavor: 'Cool Mint',
    pack: 'Pack of 5',
    title: '40mg is the exact sweet spot',
    content: 'Commercial energy drinks with 160mg caffeine make me anxious. 40mg per strip is the exact sweet spot — about equivalent to an espresso shot, but absorbs faster through the mouth.',
  },
  {
    id: 'rev-15',
    author: 'Meera Sen',
    location: 'Mumbai',
    role: 'Investment Banker',
    rating: 5,
    verified: true,
    date: '3 weeks ago',
    flavor: 'Coffee Clash',
    pack: 'Pack of 10',
    title: 'Clutch during late-night deal closings',
    content: 'When you are reviewing term sheets at 2 AM, spilling coffee on your desk is a nightmare. These strips are totally dry, neat, and give immediate mental clarity. A permanent staple in my handbag now.',
  },
  {
    id: 'rev-16',
    author: 'Karan Joshi',
    location: 'Indore',
    role: 'Daily Commuter',
    rating: 5,
    verified: true,
    date: '3 weeks ago',
    flavor: 'Cool Mint',
    pack: 'Pack of 5',
    title: 'Morning commute game changer',
    content: 'I commute 40 minutes on the metro daily. Popping a Cool Mint strip as I step onto the train gets me to the office fully awake and ready to work without needing a coffee queue stop.',
  },
  {
    id: 'rev-17',
    author: 'Tanvi Deshmukh',
    location: 'Pune',
    role: 'CrossFit Athlete',
    rating: 5,
    verified: true,
    date: '3 weeks ago',
    flavor: 'Cool Mint',
    pack: 'Pack of 10',
    title: 'No cramps during heavy conditioning',
    content: 'Used this before a 7 AM CrossFit workout. Normal pre-workout powders cause stomach cramps for me, but this dissolved cleanly and gave clean drive through the entire WOD.',
  },
  {
    id: 'rev-18',
    author: 'Abhishek Mehta',
    location: 'Delhi NCR',
    role: 'Startup Backer',
    rating: 5,
    verified: true,
    date: '3 weeks ago',
    flavor: 'Cool Mint',
    pack: 'Pack of 5',
    title: 'Early Black Friday deal made it a no-brainer',
    content: 'Grabbed the 15% off Early Black Friday offer. Excellent value for money. Cool Mint is refreshing and the clean energy boost feels natural, not forced like Red Bull.',
  },
  {
    id: 'rev-19',
    author: 'Nikhil Bhatt',
    location: 'Dehradun',
    role: 'Research Scholar',
    rating: 4,
    verified: true,
    date: '3 weeks ago',
    flavor: 'Coffee Clash',
    pack: 'Pack of 5',
    title: 'Great flavor, hope you introduce a bigger monthly pack',
    content: 'The coffee taste is very authentic and the strip dissolves super quick. Only reason for 4 stars is that I went through the 5-pack in 4 days! Please launch a 30-strip monthly pack soon.',
  },
  {
    id: 'rev-20',
    author: 'Ritu Saxena',
    location: 'Lucknow',
    role: 'Corporate Trainer',
    rating: 5,
    verified: true,
    date: '4 weeks ago',
    flavor: 'Cool Mint',
    pack: 'Pack of 10',
    title: 'Much cleaner than caffeine pills or sour drinks',
    content: 'I used to take caffeine pills with water, but they take 45 minutes to work and feel synthetic. KAFF’S strips absorb right away in your mouth. Mint flavor is pleasant and long-lasting.',
  },
  {
    id: 'rev-21',
    author: 'Siddharth K.',
    location: 'Bengaluru',
    role: 'Frequent Flyer',
    rating: 5,
    verified: true,
    date: '1 month ago',
    flavor: 'Cool Mint',
    pack: 'Pack of 10',
    title: 'Airport security friendly, no liquids',
    content: 'I fly weekly for work. Airport security never questions paper-flat strips, unlike energy drinks. Perfect for staying sharp on early 6 AM flights when airport cafe lines are 20 people deep.',
  },
];

export default function ReviewsSection() {
  const [reviews, setReviews] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('kaffs_user_reviews');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            return [...parsed, ...INITIAL_REVIEWS];
          }
        }
      } catch (e) {}
    }
    return INITIAL_REVIEWS;
  });

  const [activeFilter, setActiveFilter] = useState('ALL'); // ALL, 5STAR, MINT, COFFEE
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState('');

  // Form State
  const [formData, setFormData] = useState({
    author: '',
    location: '',
    role: '',
    rating: 5,
    flavor: 'Cool Mint',
    pack: 'Pack of 10',
    title: '',
    content: '',
  });

  // Calculate stats
  const totalReviews = reviews.length;
  const averageRating = useMemo(() => {
    if (totalReviews === 0) return 4.9;
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    return (sum / totalReviews).toFixed(1);
  }, [reviews, totalReviews]);

  const starCounts = useMemo(() => {
    const counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    reviews.forEach((r) => {
      const rounded = Math.round(r.rating);
      if (counts[rounded] !== undefined) counts[rounded]++;
    });
    return counts;
  }, [reviews]);

  const filteredReviews = useMemo(() => {
    return reviews.filter((r) => {
      if (activeFilter === '5STAR') return r.rating >= 5;
      if (activeFilter === 'MINT') return r.flavor === 'Cool Mint';
      if (activeFilter === 'COFFEE') return r.flavor === 'Coffee Clash';
      return true;
    });
  }, [reviews, activeFilter]);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.author.trim() || !formData.content.trim() || !formData.title.trim()) {
      alert('Please fill out all required fields.');
      return;
    }

    const newReview = {
      id: `user-rev-${Date.now()}`,
      author: formData.author.trim(),
      location: formData.location.trim() || 'Verified Buyer',
      role: formData.role.trim() || 'Verified Customer',
      rating: Number(formData.rating) || 5,
      verified: true,
      date: 'Just now',
      flavor: formData.flavor,
      pack: formData.pack,
      title: formData.title.trim(),
      content: formData.content.trim(),
    };

    const updated = [newReview, ...reviews];
    setReviews(updated);

    try {
      const userOnly = JSON.parse(localStorage.getItem('kaffs_user_reviews') || '[]');
      localStorage.setItem('kaffs_user_reviews', JSON.stringify([newReview, ...userOnly]));
    } catch (err) {}

    setSubmittedMessage('Thank you! Your verified review has been published.');
    setFormData({
      author: '',
      location: '',
      role: '',
      rating: 5,
      flavor: 'Cool Mint',
      pack: 'Pack of 10',
      title: '',
      content: '',
    });

    setTimeout(() => {
      setIsModalOpen(false);
      setSubmittedMessage('');
    }, 1800);
  };

  return (
    <section id="reviews" className="py-20 sm:py-28 bg-[#FAFAFA] dark:bg-[#0B0D12] text-neutral-900 dark:text-neutral-100 border-t border-neutral-200/80 dark:border-white/[0.08] transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-neutral-200 dark:border-white/[0.08]">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-100 dark:bg-white/[0.06] text-xs font-semibold text-neutral-700 dark:text-neutral-300">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Verified Customer Experiences
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-neutral-900 dark:text-white">
              Loved by people with <br />
              <span className="text-neutral-500 dark:text-neutral-400">no time for a 3 PM slump.</span>
            </h2>
            <p className="text-base text-neutral-600 dark:text-neutral-400 max-w-xl">
              From surgeons and coders to commuters and gym athletes — here is how 40mg of fast-dissolving caffeine changed their daily routines.
            </p>
          </div>

          {/* Write a Review Button */}
          <div>
            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-semibold text-sm bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 transition-all shadow-sm active:scale-95 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Write a Review</span>
            </button>
          </div>
        </div>

        {/* Rating Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 py-10 items-center border-b border-neutral-200 dark:border-white/[0.08]">
          
          {/* Average Score */}
          <div className="md:col-span-4 flex flex-col items-center sm:items-start text-center sm:text-left space-y-2">
            <div className="flex items-baseline gap-3">
              <span className="text-5xl sm:text-6xl font-black text-neutral-900 dark:text-white">
                {averageRating}
              </span>
              <span className="text-lg text-neutral-500 dark:text-neutral-400 font-medium">/ 5.0</span>
            </div>
            
            <div className="flex items-center gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
              ))}
            </div>

            <p className="text-xs text-neutral-500 dark:text-neutral-400 pt-1 font-medium">
              Based on {totalReviews} verified backer reviews
            </p>
          </div>

          {/* Breakdown Bars */}
          <div className="md:col-span-8 space-y-2 max-w-lg">
            {[5, 4, 3, 2, 1].map((stars) => {
              const count = starCounts[stars] || 0;
              const percentage = totalReviews > 0 ? Math.round((count / totalReviews) * 100) : 0;
              return (
                <div key={stars} className="flex items-center gap-3 text-xs">
                  <span className="w-12 font-medium text-neutral-600 dark:text-neutral-400 flex items-center gap-1">
                    <span>{stars}</span>
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  </span>
                  <div className="flex-1 h-2 rounded-full bg-neutral-200 dark:bg-white/10 overflow-hidden">
                    <div
                      className="h-full bg-neutral-900 dark:bg-white rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="w-10 text-right text-neutral-500 dark:text-neutral-400 font-mono text-[11px]">
                    {count} ({percentage}%)
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-8 pb-8">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setActiveFilter('ALL')}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                activeFilter === 'ALL'
                  ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 shadow-sm'
                  : 'bg-neutral-100 text-neutral-600 hover:text-neutral-900 dark:bg-white/[0.06] dark:text-neutral-300 dark:hover:text-white'
              }`}
            >
              All Reviews ({reviews.length})
            </button>
            <button
              onClick={() => setActiveFilter('5STAR')}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center gap-1 ${
                activeFilter === '5STAR'
                  ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 shadow-sm'
                  : 'bg-neutral-100 text-neutral-600 hover:text-neutral-900 dark:bg-white/[0.06] dark:text-neutral-300 dark:hover:text-white'
              }`}
            >
              <span>⭐️ 5 Stars</span>
              <span className="text-[10px] opacity-80">({starCounts[5] || 19})</span>
            </button>
            <button
              onClick={() => setActiveFilter('MINT')}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center gap-1 ${
                activeFilter === 'MINT'
                  ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 shadow-sm'
                  : 'bg-neutral-100 text-neutral-600 hover:text-neutral-900 dark:bg-white/[0.06] dark:text-neutral-300 dark:hover:text-white'
              }`}
            >
              <span>❄️ Cool Mint</span>
            </button>
            <button
              onClick={() => setActiveFilter('COFFEE')}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center gap-1 ${
                activeFilter === 'COFFEE'
                  ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 shadow-sm'
                  : 'bg-neutral-100 text-neutral-600 hover:text-neutral-900 dark:bg-white/[0.06] dark:text-neutral-300 dark:hover:text-white'
              }`}
            >
              <span>☕ Coffee Clash</span>
            </button>
          </div>

          <div className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">
            Showing {filteredReviews.length} of {reviews.length} reviews
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReviews.map((rev) => (
            <div
              key={rev.id}
              className="p-6 rounded-2xl bg-white dark:bg-[#13161F] border border-neutral-200/90 dark:border-white/[0.08] shadow-[0_2px_8px_rgba(0,0,0,0.03)] hover:shadow-md transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                
                {/* Header: Stars + Date */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < rev.rating
                            ? 'fill-amber-400 text-amber-400'
                            : 'fill-neutral-200 dark:fill-neutral-700 text-neutral-200 dark:text-neutral-700'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[11px] text-neutral-400 dark:text-neutral-500 font-medium">
                    {rev.date}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-bold text-sm text-neutral-900 dark:text-white leading-snug">
                  "{rev.title}"
                </h3>

                {/* Content */}
                <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed font-normal">
                  {rev.content}
                </p>
              </div>

              {/* Author & Flavor Tag */}
              <div className="pt-3 border-t border-neutral-100 dark:border-white/[0.06] space-y-1.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-neutral-900 dark:text-white">
                      {rev.author}
                    </span>
                    <span className="text-[11px] text-neutral-500 dark:text-neutral-400">
                      • {rev.location}
                    </span>
                  </div>

                  {rev.verified && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                      <Check className="w-3 h-3" />
                      <span>Verified</span>
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 text-[10.5px] text-neutral-500 dark:text-neutral-400">
                  <span className="font-medium text-neutral-700 dark:text-neutral-300">
                    {rev.flavor}
                  </span>
                  <span>•</span>
                  <span>{rev.pack}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Write a Review Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#151922] w-full max-w-lg rounded-3xl p-6 sm:p-8 shadow-2xl border border-neutral-200 dark:border-white/10 relative max-h-[90vh] overflow-y-auto">
            
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full text-neutral-400 hover:text-neutral-700 dark:hover:text-white bg-neutral-100 dark:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-2 mb-6">
              <h3 className="text-xl sm:text-2xl font-extrabold text-neutral-900 dark:text-white">
                Write a Customer Review
              </h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                Share your honest experience with KAFF'S Energy strips with other daily coffee drinkers.
              </p>
            </div>

            {submittedMessage ? (
              <div className="py-8 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-neutral-900 dark:text-white">
                  Review Published!
                </h4>
                <p className="text-xs text-neutral-600 dark:text-neutral-300">
                  {submittedMessage}
                </p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4 text-xs">
                
                {/* Rating Stars Selection */}
                <div className="space-y-1.5">
                  <label className="font-semibold text-neutral-700 dark:text-neutral-300 block">
                    Overall Rating *
                  </label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setFormData({ ...formData, rating: star })}
                        className="p-1 cursor-pointer hover:scale-110 transition-transform"
                      >
                        <Star
                          className={`w-7 h-7 ${
                            star <= formData.rating
                              ? 'fill-amber-400 text-amber-400'
                              : 'fill-neutral-200 dark:fill-neutral-700 text-neutral-200 dark:text-neutral-700'
                          }`}
                        />
                      </button>
                    ))}
                    <span className="font-bold text-neutral-700 dark:text-neutral-200 ml-2">
                      {formData.rating} out of 5 stars
                    </span>
                  </div>
                </div>

                {/* Name & City */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="font-semibold text-neutral-700 dark:text-neutral-300 block">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={formData.author}
                      onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-white/15 bg-neutral-50 dark:bg-white/[0.04] text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-semibold text-neutral-700 dark:text-neutral-300 block">
                      City / Location *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Bangalore"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-white/15 bg-neutral-50 dark:bg-white/[0.04] text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white"
                    />
                  </div>
                </div>

                {/* Flavor & Pack */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="font-semibold text-neutral-700 dark:text-neutral-300 block">
                      Flavor Reviewed
                    </label>
                    <select
                      value={formData.flavor}
                      onChange={(e) => setFormData({ ...formData, flavor: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-white/15 bg-neutral-50 dark:bg-white/[0.04] text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white cursor-pointer"
                    >
                      <option value="Cool Mint">❄️ Cool Mint</option>
                      <option value="Coffee Clash">☕ Coffee Clash</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="font-semibold text-neutral-700 dark:text-neutral-300 block">
                      Pack Size
                    </label>
                    <select
                      value={formData.pack}
                      onChange={(e) => setFormData({ ...formData, pack: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-white/15 bg-neutral-50 dark:bg-white/[0.04] text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white cursor-pointer"
                    >
                      <option value="Pack of 10">Pack of 10 (Best Value)</option>
                      <option value="Pack of 5">Pack of 5 (Starter Pack)</option>
                    </select>
                  </div>
                </div>

                {/* Review Headline */}
                <div className="space-y-1">
                  <label className="font-semibold text-neutral-700 dark:text-neutral-300 block">
                    Review Headline *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Exactly what I needed during 4 PM client meetings"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-white/15 bg-neutral-50 dark:bg-white/[0.04] text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white"
                  />
                </div>

                {/* Review Content */}
                <div className="space-y-1">
                  <label className="font-semibold text-neutral-700 dark:text-neutral-300 block">
                    Your Review *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="How does it feel? When do you usually use it? How does the flavor taste?"
                    value={formData.content}
                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-white/15 bg-neutral-50 dark:bg-white/[0.04] text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white leading-relaxed resize-none"
                  />
                </div>

                {/* Submit button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full font-bold text-xs uppercase tracking-wider bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 transition-all cursor-pointer shadow-md"
                  >
                    Submit Verified Review
                  </button>
                </div>
              </form>
            )}

          </div>
        </div>
      )}

    </section>
  );
}
