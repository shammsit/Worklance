import {
  FaCode,
  FaPaintBrush,
  FaMobileAlt,
  FaRobot,
  FaBullhorn,
  FaPenNib,
  FaVideo,
  FaChartLine,
} from "react-icons/fa";

const categories = [
  { title: "Web Development", icon: FaCode },
  { title: "Graphic Design", icon: FaPaintBrush },
  { title: "Mobile Apps", icon: FaMobileAlt },
  { title: "AI Services", icon: FaRobot },
  { title: "Digital Marketing", icon: FaBullhorn },
  { title: "Content Writing", icon: FaPenNib },
  { title: "Video Editing", icon: FaVideo },
  { title: "Data Science", icon: FaChartLine },
];

export default function Categories() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-12">
          Popular Categories
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <div
                key={category.title}
                className="bg-white rounded-2xl p-8 text-center shadow hover:shadow-xl transition duration-300 cursor-pointer"
              >
                <Icon className="text-5xl text-blue-600 mx-auto mb-5" />

                <h3 className="font-semibold text-lg">
                  {category.title}
                </h3>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}