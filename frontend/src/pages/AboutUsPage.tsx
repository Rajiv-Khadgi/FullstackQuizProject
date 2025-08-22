function AboutUsPage() {
  return (
    
    <div className="min-h-screen bg-background text-gray-800 font-inter">
  {/* Hero Section */}
  <section
    className="relative w-full h-[70vh] bg-cover bg-center"
    style={{ backgroundImage: `url(../src/assets/image/image.png)` }}
  >
    <div className="absolute inset-0 bg-black opacity-65"></div>
    <div className="absolute inset-0 flex flex-col items-start justify-center text-left text-white px-[9rem] py-12">
      <h1 className="text-6xl font-bold mb-5 font-poppins">Questo</h1>
      <p className="text-2xl max-w-3xl text-gray-400">
        Helping professors with online MCQ exams.
      </p>
    </div>
  </section>

  {/* Mission */}
  <section className="py-20 px-15">
    <div className="max-w-4xl mx-auto text-center">
      <h2 className="text-4xl font-semibold text-primary mb-2">Our Mission</h2>
      <p className="text-2xl leading-relaxed text-gray-700 font-semibold mb-2">
        We believe education should be accessible and remote learning easier.
        </p>
        <p className="text-lg text-gray-700">
        At Questo, we make online exams smarter and more accessible. Our platform helps professors create MCQ-based tests with instant results, giving students a seamless way to learn and practice remotely.<br/><br/>
        We’re committed to simplifying education through intuitive design, resource-driven assessments, and a user experience that’s both functional and visually balanced.
      </p>
    </div>
  </section>

  {/* Team Section */}
  <section className="py-20 bg-container px-6">
    <div className="max-w-6xl mx-auto">
      <h2 className="text-4xl font-semibold text-primary mb-12 text-center">Meet the Team</h2>

      <div className="grid gap-12 sm:grid-cols-2">
        {/* Team Member: Bishal */}
        <div className="bg-background p-6 rounded-lg shadow-md text-center">
          <img
            src={"../src/assets/image/image2.png"} // Replace with real image
            alt="Bishal Kharel"
            className="w-32 h-32 mx-auto rounded-full object-cover shadow-lg"
          />
          <h3 className="mt-5 text-xl font-semibold">Bishal Kharel</h3>
          <p className="text-primary font-semibold text-lg">Co-founder & Collaborator</p>
          <p className="text-gray-500 mt-4 text-sm leading-relaxed">
            Bishal plays a key role in technical architecture and development support, helping shape Questo’s functionality and ensuring our platform is scalable and reliable.
          </p>
        </div>

        {/* Team Member: Dj Bikash */}
        <div className="bg-background p-6 rounded-lg shadow-md text-center">
          <img
            src={"../src/assets/image/image2.png"} // Replace with real image
            alt="Dj Bikash"
            className="w-32 h-32 mx-auto rounded-full object-cover shadow-lg"
          />
          <h3 className="mt-5 text-xl font-semibold">Dj Bikash</h3>
          <p className="text-primary font-semibold text-lg">Founder & Developer</p>
          <p className="text-gray-500 mt-4 text-sm leading-relaxed">
            The visionary behind Questo, Dj Bikash leads the full development process with a focus on accessibility, usability, and a professional interface tailored for educators.
          </p>
        </div>
      </div>
    </div>
  </section>

  {/* Call to Action */}
  <section className="text-center py-16 px-6 sm:px-12">
    <h2 className="text-2xl font-semibold mb-4">Ready to Get Started?</h2>
    <a
      href="/register"
      className="inline-block bg-primary text-white px-8 py-3 rounded-md text-lg hover:bg-primary/90 transition"
    >
      Register Now
    </a>
  </section>
</div>

 

//     <div className="min-h-screen bg-background text-gray-800">
//       {/* Hero Section */}
//       <section
//   className="relative w-full h-[70vh] bg-cover bg-center"
//   style={{ backgroundImage: 'url(../src/assets/images/image.png)' }}
// >
//   <div className="absolute inset-0 bg-black opacity-65"></div>
//   <div className="absolute inset-0 flex flex-col items-start justify-center text-left text-white px-[9rem] py-12">
//     <h1 className="text-5xl font-bold mb-3 font-poppins">About Us</h1>
//     <p className="text-[20px] max-w-3xl text-gray-400 font-inter">
//       Empowering professionals to create interactive learning experiences.
//     </p>
//   </div>
// </section>


//       {/* Content Section */}
//       <section className="py-16 px-6 sm:px-12">
//         <div className="max-w-5xl mx-auto">
//           <h2 className="text-3xl font-semibold text-primary mb-4">Our Mission</h2>
//           <p className="text-lg leading-relaxed text-gray-700">
//             Education is a fundamental right. We aim to make learning accessible to everyone, everywhere, by providing tools that facilitate remote learning and interactive content creation.
//           </p>
//         </div>
//       </section>

//       {/* Team Section */}
//       <section className="bg-container py-16 px-6 sm:px-12">
//         <div className="max-w-5xl mx-auto text-center">
//           <h2 className="text-3xl font-semibold text-primary mb-8">Meet the Team</h2>
//           <div className="flex flex-col sm:flex-row justify-center gap-12">
//             <div className="text-center">
//               <div className="w-32 h-32 mx-auto rounded-full bg-primary text-white flex items-center justify-center text-xl font-bold shadow-lg">
//                 BK
//               </div>
//               <h3 className="mt-4 text-xl font-semibold">Bishal Kharel</h3>
//               <p className="text-gray-600">Co-founder & Collaborator</p>
//             </div>
//             <div className="text-center">
//               <div className="w-32 h-32 mx-auto rounded-full bg-primary text-white flex items-center justify-center text-xl font-bold shadow-lg">
//                 DB
//               </div>
//               <h3 className="mt-4 text-xl font-semibold">Dj Bikash</h3>
//               <p className="text-gray-600">Founder & Developer</p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Call to Action */}
//       <section className="text-center py-16 px-6 sm:px-12">
//         <h2 className="text-2xl font-semibold mb-4">Ready to Get Started?</h2>
//         <a href="/register" className="inline-block bg-primary text-white px-8 py-3 rounded-md text-lg hover:bg-primary/90 transition">
//           Register Now
//         </a>
//       </section>
//     </div>
  );
}

export default AboutUsPage;
