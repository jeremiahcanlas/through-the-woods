"use client";

import { Container, Text } from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { COPY } from "@/data/copy";
import { ROUTES } from "@/lib/routes";

const REDIRECT_DELAY_SECONDS = 3;
const ONE_SECOND_MS = 1000;

export const NotFoundRedirect = () => {
  const router = useRouter();
  const [secondsLeft, setSecondsLeft] = useState(REDIRECT_DELAY_SECONDS);

  useEffect(() => {
    const countdown = setInterval(
      () => setSecondsLeft((seconds) => Math.max(seconds - 1, 0)),
      ONE_SECOND_MS
    );
    const redirect = setTimeout(
      () => router.push(ROUTES.home),
      REDIRECT_DELAY_SECONDS * ONE_SECOND_MS
    );

    return () => {
      clearInterval(countdown);
      clearTimeout(redirect);
    };
  }, [router]);

  return (
    <Container textAlign="center" paddingY="32">
      <Text>{COPY.notFound.message}</Text>
      <Text>{COPY.notFound.redirect(secondsLeft)}</Text>
    </Container>
  );
};
