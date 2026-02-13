"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Heart } from "lucide-react";
import { motion } from "framer-motion";

export default function ConfirmationView() {
  return (
    <motion.div
      key="confirmation"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7 }}
      className="w-full max-w-md"
    >
      <Card className="text-center shadow-2xl border-accent/50 bg-card/80 backdrop-blur-md">
        <CardContent className="p-8">
          <Heart className="w-20 h-20 text-accent mx-auto mb-6 animate-pulse" />
          <h2 className="font-headline text-3xl md:text-4xl text-primary mb-4">
            Thank you, love!!!
          </h2>
          <p className="text-lg text-foreground/90">
            Thank you for picking me to ride along with you. Let's take a trip
            down memory lane.
          </p>
        </CardContent>
        <CardFooter className="p-6 pt-0">
          <Button
            asChild
            size="lg"
            className="w-full bg-accent hover:bg-accent/90"
          >
            <a
              href="https://wayground.com/join?gc=63353102&source=liveDashboard"
              target="_blank"
              rel="noopener noreferrer"
            >
              Start
            </a>
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
