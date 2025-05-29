import React from "react";

const FAQ = () => {
  return (
    <div className="w-11/12 mx-auto my-10">
      <h2 className="text-3xl text-center font-medium py-10">
        Frequently Asked Questions
      </h2>
      {/* Faq 1 */}
      <div className="collapse collapse-plus bg-base-100 border border-base-300">
        <input type="radio" name="my-accordion-3" defaultChecked />
        <div className="collapse-title font-semibold">
          Can Room Matey help me find roommates?
        </div>
        <div className="collapse-content text-sm">
          Yes! Room Matey uses a smart matching algorithm based on lifestyle,
          budget, and preferences to connect you with compatible roommates. The
          platform offers verified profiles, filtering tools, and chat features
          to simplify your search. Our user-friendly interface ensures a smooth
          experience from profile creation to final match. Many users
          successfully find roommates in days, not weeks.
        </div>
      </div>
      {/* faq 2 */}
      <div className="collapse collapse-plus bg-base-100 border border-base-300">
        <input type="radio" name="my-accordion-3" />
        <div className="collapse-title font-semibold">
          What cities does Room Matey currently operate in?
        </div>
        <div className="collapse-content text-sm">
          Room Matey currently operates in major Bangladesh cities like Dhaka
          Chittagong Rajshahi Comilla Gazipur. We’re rapidly expanding—more
          cities are added based on user demand and trends. If your city isn't
          listed, you can request service directly through our app or website.
          Stay tuned to our blog or newsletter for updates on newly supported
          locations.
        </div>
      </div>
      {/* faq 3 */}
      <div className="collapse collapse-plus bg-base-100 border border-base-300">
        <input type="radio" name="my-accordion-3" />
        <div className="collapse-title font-semibold">
          Is there a cost to sign up or use Room Matey?
        </div>
        <div className="collapse-content text-sm">
          Signing up on Room Matey is free and includes access to basic roommate
          search features. Premium plans unlock extras like advanced filters,
          profile boosts, and priority matching. No hidden fees—subscriptions
          are clearly outlined and optional. You can explore most of the
          platform before deciding to upgrade.
        </div>
      </div>
      {/* faq 4 */}
      <div className="collapse collapse-plus bg-base-100 border border-base-300">
        <input type="radio" name="my-accordion-3" />
        <div className="collapse-title font-semibold">
          What cities does Room Matey currently operate in?
        </div>
        <div className="collapse-content text-sm">
          Room Matey currently operates in major Bangladesh cities like Dhaka
          Chittagong Rajshahi Comilla Gazipur. We’re rapidly expanding—more
          cities are added based on user demand and trends. If your city isn't
          listed, you can request service directly through our app or website.
          Stay tuned to our blog or newsletter for updates on newly supported
          locations.
        </div>
      </div>
      {/* faq 5 */}
      <div className="collapse collapse-plus bg-base-100 border border-base-300">
        <input type="radio" name="my-accordion-3" />
        <div className="collapse-title font-semibold">
          Can I find a roommate to team up with me to find a place?
        </div>
        <div className="collapse-content text-sm">
          Absolutely! Room Matey allows you to connect with users also looking
          for someone to co-rent. You can filter matches by rental budget,
          location preferences, and move-in dates. Our platform includes
          messaging and profile insights to help build trust early on. It’s
          ideal for users who don’t have a place yet but want to search
          together.
        </div>
      </div>
      {/* faq 6 */}
      <div className="collapse collapse-plus bg-base-100 border border-base-300">
        <input type="radio" name="my-accordion-3" />
        <div className="collapse-title font-semibold">
          How does Room Matey ensure user safety and profile authenticity?
        </div>
        <div className="collapse-content text-sm">
          Room Matey verifies user emails and phone numbers and offers optional
          ID verification. Profiles are monitored for suspicious activity, and
          users can report or block others. We use encryption to protect
          messages and personal info. Safety tips and in-app reporting features
          help maintain a secure environment.
        </div>
      </div>

      {/* faq 7 */}
      <div className="collapse collapse-plus bg-base-100 border border-base-300">
        <input type="radio" name="my-accordion-3" />
        <div className="collapse-title font-semibold">
          Can I update or delete my Room Matey profile anytime?
        </div>
        <div className="collapse-content text-sm">
          Yes, you can edit your profile details at any time through the
          dashboard. To delete your account, simply go to Account Settings and
          select “Delete Account.” Your data is permanently removed upon
          deletion, following privacy regulations. You remain in full control of
          your profile and visibility at all times.
        </div>
      </div>

      {/* faq 8 */}
      <div className="collapse collapse-plus bg-base-100 border border-base-300">
        <input type="radio" name="my-accordion-3" />
        <div className="collapse-title font-semibold">
          What if I have issues or need support while using Room Matey?
        </div>
        <div className="collapse-content text-sm">
          Room Matey offers a Help Center with FAQs, guides, and troubleshooting
          tips. You can also contact our support team via live chat or email
          24/7. Premium users receive priority assistance for faster resolution.
          We’re committed to resolving issues quickly to ensure a smooth
          experience.
        </div>
      </div>
      {/* faq 9 */}
      <div className="collapse collapse-plus bg-base-100 border border-base-300">
        <input type="radio" name="my-accordion-3" />
        <div className="collapse-title font-semibold">
          What cities does Room Matey currently operate in?
        </div>
        <div className="collapse-content text-sm">
          Yes, Room Matey includes listings and roommate matches for short-term
          rentals. Filter your search by lease length, including options like
          month-to-month or sublets. Ideal for students, interns, or digital
          nomads needing flexible arrangements. Clearly marked listings help you
          find the right fit for your timeline.
        </div>
      </div>
      {/* faq 10  */}
      <div className="collapse collapse-plus bg-base-100 border border-base-300">
        <input type="radio" name="my-accordion-3" />
        <div className="collapse-title font-semibold">
          Does Room Matey support short-term or temporary stays?
        </div>
        <div className="collapse-content text-sm">
          Yes, Room Matey includes listings and roommate matches for short-term
          rentals. Filter your search by lease length, including options like
          month-to-month or sublets. Ideal for students, interns, or digital
          nomads needing flexible arrangements. Clearly marked listings help you
          find the right fit for your timeline.
        </div>
      </div>
    </div>
  );
};

export default FAQ;
