"use client";

import { useState } from "react";
import Input from "../Input";
import Button from "../Button";
import styles from "./style.module.css";
import toast from "react-hot-toast";

const WaitlistForm = () => {
  const [email, setEmail] = useState<string>("");
  const [loading, isLoading] = useState<boolean>(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();

    isLoading(true);
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (!res.ok) {
        console.log(data.error || "Something went wrong");
        isLoading(false);
        toast.error("Something Went Wrong. Please Try Again Later.");
      } else {
        console.log(data.message || "Subscribed!");
        toast.success("You Subscribed Successfully!");
        isLoading(false);
        setEmail("");
      }
    } catch (err) {
      toast.error("Something Went Wrong. Please Try Again Later.");
      isLoading(false);
      console.log(err);
    }
  };

  return (
    <form className={styles.container} onSubmit={(e) => handleSubscribe(e)}>
      <Input value={email} onChange={(e) => setEmail(e)} />
      <Button loading={loading}>Join Waitlist</Button>
    </form>
  );
};

export default WaitlistForm;
