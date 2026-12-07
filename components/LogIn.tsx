"use client";

import {
  Button,
  Container,
  Heading,
  IconButton,
  Stack,
  Text,
} from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition, type FormEvent } from "react";
import { LuEye, LuEyeOff } from "react-icons/lu";

import { toaster } from "@/components/ui/Toaster";
import { COPY } from "@/data/copy";
import { hasErrors, type FieldErrors } from "@/lib/fieldErrors";
import { isOwnerSignInConfigured } from "@/lib/ownerPassword";
import { signInAsOwner, useSession } from "@/lib/session";
import { TextField } from "./form/TextField";
import { useFieldErrors } from "./form/useFieldErrors";
import { PageContainer } from "./PageContainer";
import { startDemo } from "./startDemo";

const LOGIN_FIELD_NAMES = ["username", "password"] as const;
type LoginFieldName = (typeof LOGIN_FIELD_NAMES)[number];

/** Why signing in failed, if it did: the form as a whole, not one field. */
type LoginFailure = "wrongCredentials" | "notConfigured";

const FAILURE_MESSAGES: Record<LoginFailure, string> = {
  wrongCredentials: COPY.login.errors.failed,
  notConfigured: COPY.login.errors.notConfigured,
};

const readField = (formData: FormData, name: LoginFieldName): string => {
  const value = formData.get(name);

  return typeof value === "string" ? value.trim() : "";
};

const getLoginErrors = (formData: FormData): FieldErrors<LoginFieldName> => {
  const errors: FieldErrors<LoginFieldName> = {};

  if (!readField(formData, "username")) {
    errors.username = COPY.login.errors.usernameMissing;
  }
  if (!readField(formData, "password")) {
    errors.password = COPY.login.errors.passwordMissing;
  }

  return errors;
};

/**
 * The owner's sign-in. Nothing links here: visitors start the guest demo
 * from the home menu, and the owner comes to /login directly. A visitor who
 * lands here anyway gets a way into the demo under the form.
 */
export const LogIn = () => {
  const router = useRouter();
  const session = useSession();
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [failure, setFailure] = useState<LoginFailure>();
  // The password check takes a few hundred milliseconds (see ownerPassword.ts).
  const [isChecking, startChecking] = useTransition();
  const fieldErrors = useFieldErrors({
    fieldNames: LOGIN_FIELD_NAMES,
    validate: getLoginErrors,
  });

  // Signing in (or arriving already signed in) sends the visitor home.
  useEffect(() => {
    if (session) {
      router.replace("/");
    }
  }, [session, router]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const errors = getLoginErrors(formData);

    if (hasErrors(errors)) {
      fieldErrors.reportErrors(form, errors);
      return;
    }

    if (!isOwnerSignInConfigured()) {
      setFailure("notConfigured");
      return;
    }

    startChecking(async () => {
      const ownerSession = await signInAsOwner(
        readField(formData, "username"),
        readField(formData, "password")
      );

      if (!ownerSession) {
        setFailure("wrongCredentials");
        return;
      }

      toaster.create({
        type: "success",
        ...COPY.login.welcome(ownerSession.username),
      });
    });
  };

  const handleChange = (event: FormEvent<HTMLFormElement>) => {
    setFailure(undefined);
    fieldErrors.handleChange(event);
  };

  return (
    <PageContainer>
      <Container maxWidth="md" paddingTop={{ base: "4", md: "12" }} paddingBottom="16">
        <Stack gap="10">
          <Stack gap="3">
            <Heading
              as="h1"
              fontFamily="journal"
              fontSize={{ base: "4xl", md: "5xl" }}
              fontWeight="medium"
              lineHeight="1.05"
            >
              {COPY.login.title}
            </Heading>
            <Text color="fg.muted">{COPY.login.intro}</Text>
          </Stack>

          <form
            noValidate
            onSubmit={handleSubmit}
            onBlur={fieldErrors.handleBlur}
            onChange={handleChange}
          >
            <Stack gap="6" colorPalette="forest">
              <TextField
                label={COPY.login.usernameLabel}
                name="username"
                autoComplete="username"
                error={fieldErrors.errors.username}
              />
              <TextField
                label={COPY.login.passwordLabel}
                name="password"
                type={isPasswordVisible ? "text" : "password"}
                autoComplete="current-password"
                error={fieldErrors.errors.password}
                endElement={
                  <IconButton
                    aria-label={
                      isPasswordVisible
                        ? COPY.login.hidePassword
                        : COPY.login.showPassword
                    }
                    aria-pressed={isPasswordVisible}
                    variant="ghost"
                    size="xs"
                    // The end element's wrapper ignores clicks by default.
                    pointerEvents="auto"
                    onClick={() => setIsPasswordVisible((isVisible) => !isVisible)}
                  >
                    {isPasswordVisible ? <LuEyeOff /> : <LuEye />}
                  </IconButton>
                }
              />
              {/* role="alert" reads it out as soon as it appears. */}
              {failure && (
                <Text role="alert" color="fg.error" fontSize="sm">
                  {FAILURE_MESSAGES[failure]}
                </Text>
              )}
              <Button
                type="submit"
                colorPalette="forest"
                alignSelf="start"
                loading={isChecking}
                loadingText={COPY.login.submitting}
              >
                {COPY.login.submit}
              </Button>
            </Stack>
          </form>

          <Text color="fg.muted" paddingTop="6" borderTopWidth="1px" borderColor="border.muted">
            {COPY.login.demoPrompt}{" "}
            <Button
              variant="plain"
              colorPalette="forest"
              color="colorPalette.fg"
              padding="0"
              height="auto"
              // Buttons set their own size; match the sentence around it.
              fontSize="inherit"
              verticalAlign="baseline"
              textDecoration="underline"
              textUnderlineOffset="3px"
              onClick={startDemo}
            >
              {COPY.login.tryDemo}
            </Button>
          </Text>
        </Stack>
      </Container>
    </PageContainer>
  );
};
