import Time "mo:core/Time";
import List "mo:core/List";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";

actor {
  type Booking = {
    id : Nat;
    guestName : Text;
    phoneNumber : Text;
    date : Time.Time;
    time : Text;
    partySize : Nat;
    specialRequests : ?Text;
  };

  type ContactMessage = {
    senderName : Text;
    phone : Text;
    message : Text;
    timestamp : Time.Time;
  };

  let bookings = List.empty<Booking>();
  let contactMessages = List.empty<ContactMessage>();
  var nextBookingId = 0;

  public shared ({ caller }) func makeBooking(
    guestName : Text,
    phoneNumber : Text,
    date : Time.Time,
    time : Text,
    partySize : Nat,
    specialRequests : ?Text,
  ) : async Nat {
    let booking : Booking = {
      id = nextBookingId;
      guestName;
      phoneNumber;
      date;
      time;
      partySize;
      specialRequests;
    };

    bookings.add(booking);
    nextBookingId += 1;
    booking.id;
  };

  public shared ({ caller }) func submitContactMessage(senderName : Text, phone : Text, message : Text) : async () {
    let contactMessage : ContactMessage = {
      senderName;
      phone;
      message;
      timestamp = Time.now();
    };

    contactMessages.add(contactMessage);
  };

  public query ({ caller }) func getAllBookings() : async [Booking] {
    bookings.values().toArray();
  };

  public query ({ caller }) func getAllContactMessages() : async [ContactMessage] {
    contactMessages.values().toArray();
  };

  public query ({ caller }) func getBookingById(id : Nat) : async Booking {
    let found = bookings.values().find(func(b) { b.id == id });

    switch (found) {
      case (null) { Runtime.trap("Booking not found") };
      case (?booking) { booking };
    };
  };
};
