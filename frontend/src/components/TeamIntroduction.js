import React from "react";

// می‌توانید این کامپوننت را در یک فایل جداگانه ایجاد کنید
const CheckmarkIcon = () => (
  <svg
    className="w-5 h-5 text-teal-400"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M5 13l4 4L19 7"
    ></path>
  </svg>
);

const TeamIntroductionRedesigned = ({ onNavigate, user }) => {
  const teamMembers = [
    {
      id: 1,
      name: "دکتر محبوبه چهارده گری",
      title: "متخصص روانشناسی تربیتی",
      subtitle: "استاد دانشگاه و عضو هیئت علمی",
      // نکته: حتماً از تصاویر واقعی و باکیفیت استفاده کنید
      imageUrl: "", // Placeholder Image
      credentials: [
        "عضو سازمان نظام روانشناسی ایران",
        "عضو انجمن روانشناسی آمریکا (APA)",
      ],
      description:
        "خانم دکتر با تکیه بر دانش عمیق روانشناسی و با استفاده از آزمون‌های معتبر شخصیت‌شناسی، به شما کمک می‌کند تا رشته و شغل متناسب با ویژگی‌های ذاتی خود را پیدا کنید.",
      color: "from-indigo-500 to-purple-500",
    },
    {
      id: 2,
      name: "عباس گلچین",
      title: "کارشناس ارشد روانشناسی",
      subtitle: "مشاور تخصصی نوجوان و تحصیلی",
      imageUrl: "", // Placeholder Image
      credentials: [
        "عضو سازمان نظام روانشناسی ایران",
        "عضو انجمن روانشناسی آمریکا (APA)",
      ],
      description:
        "آقای گلچین نقطه اتصال دانش روانشناسی و تحلیل داده است. ایشان با ترکیب نتایج تست‌های شما و پیش‌بینی‌های هوش مصنوعی، یک نقشه راه شخصی‌سازی شده برای موفقیت شما ترسیم می‌کند.",
      color: "from-emerald-500 to-teal-500",
    },
    {
      id: 3,
      name: "علی قدمی",
      title: "مهندس کامپیوتر",
      subtitle: "متخصص هوش مصنوعی و یادگیری ماشین",
      imageUrl: "", // Placeholder Image
      credentials: [
        "طراح الگوریتم‌های پیش‌بینی رتبه",
        "مسئول زیرساخت فنی و تحلیل داده‌ها",
      ],
      description:
        "آقای قدمی مغز متفکر فنی تیم است. او با پیاده‌سازی الگوریتم‌های پیشرفته، داده‌های آموزشی شما را تحلیل کرده و به ما قدرت پیش‌بینی دقیق آینده تحصیلی‌تان را می‌دهد.",
      color: "from-amber-500 to-orange-500",
    },
  ];

  return (
    <div className="min-h-screen font-sans text-white bg-gray-900">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10rem] left-[-10rem] w-96 h-96 bg-purple-600/20 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-[-5rem] right-[-5rem] w-80 h-80 bg-teal-600/20 rounded-full filter blur-3xl animate-pulse delay-2000"></div>
      </div>

      <div className="relative z-10 max-w-6xl px-4 py-16 mx-auto sm:px-6 lg:px-8">
        {/* --- Hero Section --- */}
        <header className="mb-24 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl lg:text-6xl bg-clip-text bg-gradient-to-r from-teal-300 to-purple-400">
            آینده تحصیلی خود را هوشمندانه بسازید
          </h1>
          <p className="max-w-3xl mx-auto mt-6 text-lg leading-8 text-gray-300">
            ما با ترکیب تخصص روانشناسی و قدرت هوش مصنوعی، به شما کمک می‌کنیم تا
            بهترین مسیر را برای آینده تحصیلی و شغلی خود انتخاب کنید.
          </p>
          <div className="mt-10">
            <button
              onClick={() => onNavigate("main")}
              className="px-8 py-3 text-lg font-semibold text-white transition-transform duration-300 transform shadow-lg rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:scale-105 hover:shadow-purple-500/50"
            >
              🚀 شروع فرآیند مشاوره
            </button>
          </div>
        </header>

        {/* --- Why Choose Us Section --- */}
        <section className="mb-24">
          <h2 className="mb-12 text-3xl font-bold text-center text-white">
            چرا تیم ما؟
          </h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="p-6 text-center border bg-white/5 rounded-xl backdrop-blur-sm border-white/10">
              <div className="inline-flex items-center justify-center w-16 h-16 mb-4 text-3xl rounded-full bg-gradient-to-r from-indigo-500 to-purple-500">
                🧠
              </div>
              <h3 className="mb-2 text-xl font-semibold">
                تلفیق روانشناسی و AI
              </h3>
              <p className="text-gray-400">
                بهره‌گیری همزمان از دانش عمیق روانشناسی برای شناخت شما و
                الگوریتم‌های هوشمند برای تحلیل داده‌ها.
              </p>
            </div>
            <div className="p-6 text-center border bg-white/5 rounded-xl backdrop-blur-sm border-white/10">
              <div className="inline-flex items-center justify-center w-16 h-16 mb-4 text-3xl rounded-full bg-gradient-to-r from-emerald-500 to-teal-500">
                🎯
              </div>
              <h3 className="mb-2 text-xl font-semibold">مشاوره کاملاً شخصی</h3>
              <p className="text-gray-400">
                برنامه‌ها و پیشنهادات ما بر اساس ویژگی‌های منحصر به فرد شخصیتی و
                تحصیلی شما طراحی می‌شود.
              </p>
            </div>
            <div className="p-6 text-center border bg-white/5 rounded-xl backdrop-blur-sm border-white/10">
              <div className="inline-flex items-center justify-center w-16 h-16 mb-4 text-3xl rounded-full bg-gradient-to-r from-amber-500 to-orange-500">
                📈
              </div>
              <h3 className="mb-2 text-xl font-semibold">
                پیش‌بینی مبتنی بر داده
              </h3>
              <p className="text-gray-400">
                با تحلیل هوشمند داده‌ها، شانس موفقیت شما در رشته‌های مختلف را با
                دقت بالاتری پیش‌بینی می‌کنیم.
              </p>
            </div>
          </div>
        </section>

        {/* --- Team Members Section --- */}
        <section>
          <h2 className="mb-12 text-3xl font-bold text-center text-white">
            با متخصصان ما آشنا شوید
          </h2>
          <div className="space-y-12">
            {teamMembers.map((member) => (
              <div
                key={member.id}
                className="p-8 transition-all duration-300 transform border bg-white/5 rounded-2xl backdrop-blur-lg border-white/10 hover:border-white/20 hover:-translate-y-1 hover:shadow-2xl"
              >
                <div className="gap-8 md:flex md:items-center">
                  <div className="mb-6 text-center md:w-1/4 md:mb-0">
                    <img
                      src={member.imageUrl}
                      alt={member.name}
                      className="w-32 h-32 mx-auto rounded-full shadow-lg"
                    />
                    <h3 className="mt-4 text-xl font-bold text-white">
                      {member.name}
                    </h3>
                    <p
                      className={`text-sm font-medium bg-clip-text text-transparent bg-gradient-to-r ${member.color}`}
                    >
                      {member.title}
                    </p>
                    <p className="text-xs text-gray-400">{member.subtitle}</p>
                  </div>
                  <div className="md:w-3/4">
                    <h4 className="mb-3 text-lg font-semibold text-white">
                      نقش در تیم
                    </h4>
                    <p className="mb-6 leading-relaxed text-gray-300">
                      {member.description}
                    </p>
                    <h4 className="mb-3 text-lg font-semibold text-white">
                      اعتبارات علمی
                    </h4>
                    <ul className="space-y-2">
                      {member.credentials.map((cred, i) => (
                        <li key={i} className="flex items-center">
                          <CheckmarkIcon />
                          <span className="mr-2 text-gray-300">{cred}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* --- Final CTA Section --- */}
        <section className="mt-24 text-center">
          <div className="p-10 bg-gradient-to-r from-purple-600/50 to-indigo-600/50 rounded-2xl">
            <h2 className="text-3xl font-bold text-white">
              آماده‌اید تا بهترین تصمیم زندگی‌تان را بگیرید؟
            </h2>
            <p className="max-w-2xl mx-auto mt-4 text-lg text-gray-200">
              همین حالا اولین قدم را برای ساختن آینده‌ای درخشان بردارید. تیم ما
              آماده است تا شما را در این مسیر هیجان‌انگیز همراهی کند.
            </p>
            <div className="mt-8">
              <button
                onClick={() => onNavigate("main")}
                className="px-8 py-3 text-lg font-semibold text-purple-700 transition-transform duration-300 transform bg-white shadow-lg rounded-xl hover:scale-105 hover:bg-gray-200"
              >
                دریافت مشاوره تخصصی
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default TeamIntroductionRedesigned;
