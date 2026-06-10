export default function ServicesSection() {
  const services = [
    {
      title: "24/7 Car Support",
      desc: "Always available help during your trip.",
      img:"\imgi_34_bg-car2.png",
    },
    {
      title: "Flexible Rental Terms",
      desc: "Daily, weekly, monthly rental options.",
      img:"\imgi_33_bg-car3.png",
    },
    {
      title: "Well Maintained Cars",
      desc: "Clean and fully checked vehicles.",
      img:"\imgi_32_bg-car1.png"
    },
 
  ];

  return (
    <section className="py-16 bg-gray-50">

     

      {/* Cards */}
     <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto  mt-10">

  {services.map((item, i) => (
    <div
      key={i}
      className="relative h-52 w-[380px] rounded-4xl overflow-hidden shadow-md hover:shadow-xl transition group "
      style={{
        backgroundImage: `url(${item.img})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >

      {/* overlay */}
      <div className="absolute inset-0 bg-black/50 group-hover:bg-black/60 transition"></div>

      {/* text */}
      <div className="relative z-10 h-full flex flex-col justify-end p-4 text-white text-left">
        <h3 className="text-lg font-semibold">{item.title}</h3>
        <p className="text-sm text-gray-200">{item.desc}</p>
      </div>

    </div>
  ))}

</div>

    </section>
  );
}