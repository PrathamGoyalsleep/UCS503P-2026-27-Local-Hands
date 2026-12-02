# Week 8: Payment Experience & Customer Reviews

**Author:** Keshav Goyal (1024170318)\
**Role:** Frontend UI/UX & Client State

------------------------------------------------------------------------

## 1. Goal

Extend the customer-facing booking journey beyond scheduling by
supporting the payment experience and collecting customer feedback after
a service has been completed.

## 2. Relevant Context

After the booking and live-chat workflows were implemented, the platform
needed to support the final stages of a service transaction.
ServeConnect includes three payment options: Razorpay, Stripe and an
internal Card Simulator. The project also supports customer ratings from
1 to 5 and written reviews linked to the booking, customer and worker.

## 3. UI/UX Implementation Focus

-   Connected the payment stage with the existing booking journey so
    that payment options are presented in the context of a customer's
    service booking.
-   Supported the project's three payment paths in the application flow:
    Razorpay, Stripe and the internal Card Simulator.
-   Kept payment-related feedback within the interface so users can
    understand whether an action has succeeded or needs attention.
-   Incorporated the post-service review experience into the customer
    journey, allowing a customer to provide a rating and comment for the
    worker.
-   Ensured that review submission is associated with the relevant
    completed service rather than being treated as an unrelated public
    comment.

## 4. Key Design Considerations

-   Payment choices should be clear and distinguish the external payment
    providers from the application's internal Card Simulator.
-   The review flow should be straightforward, with an understandable
    rating scale and a space for written feedback.
-   The interface should provide clear feedback during user actions and
    avoid leaving the user uncertain about the outcome.

## 5. Outcome

The project implementation includes payment support through Razorpay,
Stripe and the Card Simulator, together with booking-linked customer
reviews and ratings. These features complete important parts of the
customer journey after a booking has been accepted and the service has
been delivered.
