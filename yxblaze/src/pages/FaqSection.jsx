export function FaqSection() {
  return (
    <section id="faq" className="py-16 lg:py-20  ">
      <div className="container mx-auto px-6 lg:px-8 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="font-bold text-3xl text-white mb-4">
            Booking Questions?
          </h2>
          <p className=" text-gray-400 text-lg">
            Everything you need to know about booking your tattoo session.
          </p>
        </div>

        <div className="space-y-6">
          {[
            {
              question: "What happens after I book my appointment?",
              answer: `You'll receive a confirmation email with preparation instructions, studio location, and your artist's contact information. Your artist will also reach out within 24 hours to discuss your design in detail.`,
            },
            {
              question: "Can I reschedule or cancel my appointment?",
              answer: `Yes! You can reschedule up to 48 hours before your appointment. Cancellations made with 24+ hours notice.`,
            },
            {
              question: "What should I bring to my appointment?",
              answer: `Wear comfortable clothing that provides easy access to the tattoo area, and bring snacks and water for longer sessions. Avoid alcohol and blood-thinning medications.`,
            },
            {
              question: "How much will my tattoo cost?",
              answer: `Final pricing depends on size, complexity, and session length. Your artist will provide a detailed quote during the consultation.`,
            },
          ]?.map((faq, index) => (
            <div
              key={index}
              className="bg-gray-800 border border-gray-800 rounded-sm p-6"
            >
              <h3 className="font-bold text-lg text-white mb-3">
                {faq?.question}
              </h3>
              <p className="text-gray-400 leading-relaxed">{faq?.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
