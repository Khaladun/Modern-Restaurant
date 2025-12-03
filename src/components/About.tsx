import { Award, Heart, Users } from 'lucide-react';

export default function About() {
  const features = [
    {
      icon: Award,
      title: 'Award Winning',
      description: 'Recognized for culinary excellence with multiple international awards',
    },
    {
      icon: Heart,
      title: 'Made with Love',
      description: 'Every dish is crafted with passion and the finest ingredients',
    },
    {
      icon: Users,
      title: 'Family Tradition',
      description: 'Three generations of recipes passed down with care',
    },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Our Story
            </h2>
            <p className="text-gray-600 text-lg mb-4 leading-relaxed">
              Founded in 1985, Savoria has been a cornerstone of fine dining, bringing together
              traditional recipes with contemporary culinary techniques. Our journey began with a
              simple vision: to create unforgettable dining experiences.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              Today, our award-winning chefs combine the freshest local ingredients with
              international flavors, creating dishes that delight the senses and warm the heart.
            </p>
          </div>
          <div className="relative h-96 rounded-lg overflow-hidden shadow-2xl">
            <img
              src="https://images.pexels.com/photos/941861/pexels-photo-941861.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Restaurant interior"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="text-center p-8 rounded-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-4">
                  <Icon className="text-amber-600" size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
