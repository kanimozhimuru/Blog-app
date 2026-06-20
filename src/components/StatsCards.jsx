import {
  FileText,
  Heart,
  Users,
  MessageCircle,
  TrendingUp,
} from "lucide-react";

export default function StatsCards({
  posts,
  likes,
}) {

  const cards = [
    {
      title: "Total Posts",
      value: posts,
      icon: FileText,
      bg: "from-blue-500 to-blue-700",
      growth: "+12%",
    },
    {
      title: "Total Likes",
      value: likes,
      icon: Heart,
      bg: "from-pink-500 to-red-500",
      growth: "+24%",
    },
    {
      title: "Active Users",
      value: 150,
      icon: Users,
      bg: "from-green-500 to-emerald-600",
      growth: "+8%",
    },
    {
      title: "Comments",
      value: 430,
      icon: MessageCircle,
      bg: "from-purple-500 to-indigo-600",
      growth: "+15%",
    },
  ];


  return (
    <div
      className="
        grid
        grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-4
        gap-6
      "
    >

      {cards.map((card) => {

        const Icon = card.icon;

        return (
          <div
            key={card.title}
            className={`
              bg-gradient-to-r 
              ${card.bg}
              text-white
              p-6
              rounded-2xl
              shadow-lg
              hover:scale-105
              hover:shadow-2xl
              transition-all
              duration-300
              cursor-pointer
              relative
              overflow-hidden
            `}
          >

            {/* Top Section */}
            <div className="flex justify-between items-center">

              <div>
                <p className="text-sm opacity-90">
                  {card.title}
                </p>

                <h2 className="text-4xl font-bold mt-2">
                  {card.value}
                </h2>
              </div>


              <div
                className="
                  bg-white/20
                  p-3
                  rounded-full
                "
              >
                <Icon size={28} />
              </div>

            </div>


            {/* Bottom Growth */}
            <div
              className="
                mt-5
                flex
                items-center
                gap-2
                text-sm
              "
            >

              <TrendingUp size={16} />

              <span>
                {card.growth} this month
              </span>

            </div>


            {/* Background Effect */}
            <div
              className="
                absolute
                -right-6
                -bottom-6
                w-24
                h-24
                bg-white/10
                rounded-full
              "
            />

          </div>
        );

      })}

    </div>
  );
}