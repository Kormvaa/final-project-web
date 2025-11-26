import React from "react";
import { Instagram, Facebook, Github } from "lucide-react";

// AboutPage.tsx
// TailwindCSS styling assumed.

export default function AboutPage() {
  const members = [
    {
      name: "Chhay Davin",
      position: "Leader",
      img: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?w=500&q=60&auto=format&fit=crop",
      socials: {
        instagram: "https://instagram.com/chhay_davin",
        facebook: "https://facebook.com/chhay.davin",
        github: "https://github.com/chhaydavin",
      },
    },
    {
      name: "Member 1",
      position: "Developer",
      img: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?w=500&q=60&auto=format&fit=crop",
      socials: {
        instagram: "https://instagram.com/member1",
        facebook: "https://facebook.com/member1",
        github: "https://github.com/member1",
      },
    },
    {
      name: "Member 2",
      position: "Designer",
      img: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?w=500&q=60&auto=format&fit=crop",
      socials: {
        instagram: "https://instagram.com/member2",
        facebook: "https://facebook.com/member2",
        github: "https://github.com/member2",
      },
    },
    {
      name: "Member 3",
      position: "Manager",
      img: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?w=500&q=60&auto=format&fit=crop",
      socials: {
        instagram: "https://instagram.com/member3",
        facebook: "https://facebook.com/member3",
        github: "https://github.com/member3",
      },
    },
    {
      name: "Member 4",
      position: "Marketing",
      img: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?w=500&q=60&auto=format&fit=crop",
      socials: {
        instagram: "https://instagram.com/member4",
        facebook: "https://facebook.com/member4",
        github: "https://github.com/member4",
      },
    },
    {
      name: "Member 5",
      position: "Support",
      img: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?w=500&q=60&auto=format&fit=crop",
      socials: {
        instagram: "https://instagram.com/member5",
        facebook: "https://facebook.com/member5",
        github: "https://github.com/member5",
      },
    },
    {
      name: "Member 6",
      position: "Editor",
      img: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?w=500&q=60&auto=format&fit=crop",
      socials: {
        instagram: "https://instagram.com/member6",
        facebook: "https://facebook.com/member6",
        github: "https://github.com/member6",
      },
    },
  ];

  const renderSocialIcons = (socials: { instagram: string; facebook: string; github: string }) => (
    <div className="flex justify-center gap-4 mt-2 text-gray-700">
      <a
        href={socials.instagram}
        target="_blank"
        rel="noreferrer"
        className="p-2 bg-gray-200 rounded-full hover:bg-gray-300 transition"
      >
        <Instagram className="w-5 h-5" />
      </a>
      <a
        href={socials.facebook}
        target="_blank"
        rel="noreferrer"
        className="p-2 bg-gray-200 rounded-full hover:bg-gray-300 transition"
      >
        <Facebook className="w-5 h-5" />
      </a>
      <a
        href={socials.github}
        target="_blank"
        rel="noreferrer"
        className="p-2 bg-gray-200 rounded-full hover:bg-gray-300 transition"
      >
        <Github className="w-5 h-5" />
      </a>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 space-y-16">
      {/* Header */}
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-3xl font-bold mb-4">Our Story</h1>
          <p className="text-gray-600 leading-relaxed">
            Founded in 2018, NextGen is a premier online shopping
            marketplace, connecting millions through a single digital platform.
            Our mission is to help our costumers shopping more easyly, engjoyable, and trustworthy. And helping them quickly find great products through a clear and smooth categories,
            with morderm experiences.
            
            <br />
            <br />

            In NextGen, 
            we believe in more than just transactions—we're building a community
            where innovation meets lifestyle, offering a vast range of products
            that elevate convenience and redefine digital living.
          </p>
        </div>

        <img
          src="https://images.unsplash.com/photo-1521335629791-ce4aec67dd47?w=800&q=80&auto=format&fit=crop"
          alt="Our story"
          className="rounded-xl w-full object-cover"
        />
      </div>

      {/* Values */}
      <div className="grid md:grid-cols-4 gap-6 text-center">
        <div className="bg-gray-50 p-6 rounded-xl">
          <h3 className="font-semibold mb-2">Our Mission</h3>
          <p className="text-gray-600 text-sm">
            To make shopping easy, enjoyable, and trustworthy by helping customers quickly find great products through clear categories, 
            engaging displays, and a smooth, modern experience.
          </p>
        </div>

        <div className="bg-gray-50 p-6 rounded-xl">
          <h3 className="font-semibold mb-2">Our Vision</h3>
          <p className="text-gray-600 text-sm">
            To become a trusted, modern marketplace where everyone can discover 
            great products effortlessly and enjoy a smooth, inspiring shopping experience.
          </p>
        </div>

        <div className="bg-gray-50 p-6 rounded-xl">
          <h3 className="font-semibold mb-2">Our Core Values</h3>
          <p className="text-gray-600 text-sm">
            We are trust, ease, quality, innovation, and genuine customer care. We aim to be clear and reliable, 
            make shopping simple, offer dependable products, keep improving our platform, and always put customers first.
          </p>
        </div>

        <div className="bg-gray-50 p-6 rounded-xl">
          <h3 className="font-semibold mb-2">Why We Started</h3>
          <p className="text-gray-600 text-sm">
            We wanted people to find good products without getting confused or overwhelmed, 
            and to feel confident every time they click “buy.”
          </p>
        </div>
      </div>

      {/* Team */}
      <h2 className="text-2xl font-semibold text-center">Team members</h2>

      {/* Top member */}
      <div className="max-w-xs mx-auto mt-6 text-center">
        <img
          src={members[0].img}
          alt={members[0].name}
          className="w-full rounded-lg"
        />
        <h3 className="mt-4 font-semibold">{members[0].name}</h3>
        <p className="text-gray-500 text-sm">{members[0].position}</p>
        {renderSocialIcons(members[0].socials)}
      </div>

      {/* Grid of remaining 6 */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10 mt-10">
        {members.slice(1).map((m, i) => (
          <div key={i} className="text-center">
            <img
              src={m.img}
              alt={m.name}
              className="w-full max-w-xs mx-auto rounded-lg"
            />
            <h3 className="mt-4 font-semibold">{m.name}</h3>
            <p className="text-gray-500 text-sm">{m.position}</p>
            {renderSocialIcons(m.socials)}
          </div>
        ))}
      </div>
    </div>
  );
}
