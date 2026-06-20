import {
  BookOpen,
  Heart,
  Users,
  MessageSquare,
  TrendingUp,
  Clock,
} from "lucide-react";

export default function Dashboard() {
  // Likes from localStorage
  const likes =
    JSON.parse(localStorage.getItem("likes")) || [];

  // Dashboard statistics
  const stats = [
    {
      title: "Total Posts",
      value: "100",
      icon: BookOpen,
      color: "bg-blue-500",
    },
    {
      title: "Total Likes",
      value: likes.length,
      icon: Heart,
      color: "bg-pink-500",
    },
    {
      title: "Readers",
      value: "5.2K",
      icon: Users,
      color: "bg-green-500",
    },
    {
      title: "Comments",
      value: "1.4K",
      icon: MessageSquare,
      color: "bg-purple-500",
    },
  ];

  // Recent blogs
  const recentPosts = [
    {
      title: "React Query Complete Guide",
      date: "Today",
    },
    {
      title: "Getting Started with Vite",
      date: "Yesterday",
    },
    {
      title: "Understanding Tailwind CSS",
      date: "2 days ago",
    },
  ];

  // Activity timeline
  const activities = [
    "New post published",
    "20 new likes received",
    "10 new followers joined",
    "Profile updated",
  ];

  return (
    <div className="p-4 md:p-6 min-h-screen">
      
      {/* Heading */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold">
          Blog Dashboard
        </h1>

        <p className="text-gray-500 dark:text-gray-400">
          Welcome back! Here's your blog performance.
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

        {stats.map((item) => (
          <div
            key={item.title}
            className={`${item.color} 
              text-white rounded-2xl p-5 shadow-lg`}
          >
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm">
                  {item.title}
                </p>

                <h2 className="text-3xl font-bold mt-2">
                  {item.value}
                </h2>
              </div>

              <item.icon size={40} />
            </div>
          </div>
        ))}

      </div>


      {/* Middle Section */}
      <div className="grid lg:grid-cols-2 gap-6 mt-8">

        {/* Recent Posts */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow p-6">

          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <BookOpen size={22} />
            Recent Blogs
          </h2>

          <div className="space-y-4">
            {recentPosts.map((post, index) => (
              <div
                key={index}
                className="border-b dark:border-gray-700 pb-3"
              >
                <h3 className="font-medium">
                  {post.title}
                </h3>

                <p className="text-gray-500 text-sm">
                  {post.date}
                </p>
              </div>
            ))}
          </div>

        </div>


        {/* Performance */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow p-6">

          <h2 className="text-xl font-semibold mb-5 flex items-center gap-2">
            <TrendingUp size={22} />
            Blog Performance
          </h2>


          <div className="space-y-5">

            <div>
              <div className="flex justify-between">
                <span>Readers Engagement</span>
                <span>85%</span>
              </div>

              <div className="w-full bg-gray-200 rounded-full h-3 mt-2">
                <div className="bg-blue-500 h-3 rounded-full w-[85%]"></div>
              </div>
            </div>


            <div>
              <div className="flex justify-between">
                <span>Content Quality</span>
                <span>92%</span>
              </div>

              <div className="w-full bg-gray-200 rounded-full h-3 mt-2">
                <div className="bg-green-500 h-3 rounded-full w-[92%]"></div>
              </div>
            </div>


            <div>
              <div className="flex justify-between">
                <span>SEO Score</span>
                <span>78%</span>
              </div>

              <div className="w-full bg-gray-200 rounded-full h-3 mt-2">
                <div className="bg-yellow-500 h-3 rounded-full w-[78%]"></div>
              </div>
            </div>

          </div>

        </div>

      </div>


      {/* Bottom Section */}
      <div className="grid md:grid-cols-2 gap-6 mt-8">

        {/* Author Profile */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow p-6">

          <h2 className="text-xl font-semibold mb-4">
            Author Profile
          </h2>

          <div className="flex items-center gap-4">

            <img
              src="https://i.pravatar.cc/100"
              alt="Author"
              className="w-20 h-20 rounded-full"
            />

            <div>
              <h3 className="font-bold">
                John Doe
              </h3>

              <p className="text-gray-500">
                Full Stack Blogger
              </p>

              <p className="text-sm mt-2">
                Passionate about React, Vite and Web Development.
              </p>
            </div>

          </div>

        </div>


        {/* Activity Timeline */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow p-6">

          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Clock size={20} />
            Recent Activity
          </h2>


          <ul className="space-y-3">

            {activities.map((activity, index) => (
              <li
                key={index}
                className="border-l-4 border-blue-500 pl-4"
              >
                {activity}
              </li>
            ))}

          </ul>

        </div>

      </div>

    </div>
  );
}