import Text "mo:core/Text";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Int "mo:core/Int";
import Array "mo:core/Array";
import Time "mo:core/Time";

actor {
  type ContactSubmission = {
    id : Nat;
    name : Text;
    email : Text;
    phone : Text;
    message : Text;
    serviceType : Text;
    timestamp : Int;
  };

  module ContactSubmission {
    public func compare(cs1 : ContactSubmission, cs2 : ContactSubmission) : Order.Order {
      Int.compare(cs1.timestamp, cs2.timestamp);
    };
  };

  type SiteSettings = {
    phoneNumber : Text;
    businessHours : Text;
  };

  let submissions = List.empty<ContactSubmission>();
  var submissionId = 0;
  var siteSettings : ?SiteSettings = null;

  // Submit contact form
  public shared ({ caller }) func submitContactForm(name : Text, email : Text, phone : Text, message : Text, serviceType : Text) : async () {
    let timestamp = Time.now();
    let submission : ContactSubmission = {
      id = submissionId;
      name;
      email;
      phone;
      message;
      serviceType;
      timestamp;
    };
    submissions.add(submission);
    submissionId += 1;
  };

  // Get all submissions sorted by timestamp
  public shared ({ caller }) func getAllSubmissions() : async [ContactSubmission] {
    let sorted = submissions.toArray().sort();
    sorted;
  };

  // Set site settings
  public shared ({ caller }) func setSiteSettings(phoneNumber : Text, businessHours : Text) : async () {
    siteSettings := ?{
      phoneNumber;
      businessHours;
    };
  };

  // Get site settings
  public query ({ caller }) func getSiteSettings() : async SiteSettings {
    switch (siteSettings) {
      case (null) { Runtime.trap("Site settings not found") };
      case (?settings) { settings };
    };
  };
};
