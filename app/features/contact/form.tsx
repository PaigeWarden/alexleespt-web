"use client";

import { useState, FormEvent, SubmitEvent } from "react";
import {
  Box,
  Button,
  Field,
  Grid,
  Heading,
  Input,
  Portal,
  Select,
  Text,
  Textarea,
  chakra,
  createListCollection,
} from "@chakra-ui/react";
import { LuArrowRight } from "react-icons/lu";

const serviceOptions = createListCollection({
  items: [
    {
      label: "Not sure yet - let's discuss!",
      value: "Not sure yet - let's discuss!",
    },
    { label: "1 to 1 Personal Training", value: "1 to 1 Personal Training" },
    { label: "Online Coach", value: "Online Coach" },
    { label: "Group Training", value: "Group Training" },
  ],
});

// Shared look for every field
const fieldStyles = {
  bg: "#f6eff1",
  border: "2px solid transparent",
  borderRadius: "8px",
  color: "gray.800",
  fontSize: "1.05rem",
  px: "14px",
  _focus: {
    outline: "none",
    borderColor: "brand.500",
    boxShadow: "0 0 0 3px rgba(176, 0, 63, 0.15)",
  },
  _focusVisible: {
    outline: "none",
    borderColor: "brand.500",
    boxShadow: "0 0 0 3px rgba(176, 0, 63, 0.15)",
  },
};

const labelProps = {
  color: "gray.900",
  fontWeight: "bold",
  fontSize: { base: "md", lg: "lg" },
  letterSpacing: "tight",
  mb: 2,
} as const;

const cardProps = {
  backgroundColor: "secondary.100",
  borderRadius: "xl",
  boxShadow: "0 6px 20px rgba(43, 42, 45, 0.10)",
  p: { base: 6, md: 8, lg: 12 },
  maxW: "800px",
  mx: "auto",
  mt: 8,
} as const;

type Status = "idle" | "sending" | "sent" | "error";
type FieldName = "name" | "email" | "message";
type FieldErrors = Partial<Record<FieldName, string>>;

function validateField(name: FieldName, value: string): string | undefined {
  if (!value.trim()) {
    return name === "message"
      ? "Please enter a message."
      : `Please enter your ${name}.`;
  }

  if (
    name === "email" &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
  ) {
    return "Please enter a valid email address.";
  }
}

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});

  function updateFieldError(name: FieldName, value: string) {
    setErrors((current) => ({
      ...current,
      [name]: validateField(name, value),
    }));
  }

  async function onSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);
    console.log("Form data:", Object.fromEntries(data.entries()));
    const nextErrors: FieldErrors = {};
    for (const name of ["name", "email"] as const) {
      const error = validateField(name, String(data.get(name) ?? ""));
      if (error) nextErrors[name] = error;
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("sending");

    try {
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(
          data as unknown as Record<string, string>
        ).toString(),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  // Thank-you state
  if (status === "sent") {
    return (
      <Box {...cardProps} textAlign="center" role="status" py={12}>
        <Heading
          as="h2"
          textTransform="uppercase"
          color="brand.500"
          fontSize="2rem"
          lineHeight="1.05"
          mb={3}
        >
          Message sent
        </Heading>
        <Text fontSize="1.1rem" color="gray.700">
          Thanks for getting in touch. I’ll reply as soon as I can.
        </Text>
      </Box>
    );
  }

  return (
    <chakra.form name="contact" noValidate onSubmit={onSubmit} {...cardProps}>
      {/* Netlify */}
      <input type="hidden" name="form-name" value="contact" />

      {/* Honeypot: hidden from people, catches bots */}
      <input
        name="bot-field"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ position: "absolute", left: "-9999px" }}
      />

      {/* Name + Email */}
      <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap={6}>
        <Field.Root required invalid={Boolean(errors.name)}>
          <Field.Label {...labelProps}>NAME</Field.Label>
          <Input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            onBlur={(event) =>
              updateFieldError("name", event.currentTarget.value)
            }
            onChange={(event) => {
              if (errors.name) {
                updateFieldError("name", event.currentTarget.value);
              }
            }}
            height="50px"
            width="100%"
            {...fieldStyles}
          />
          {errors.name && (
            <Field.ErrorText fontSize="lg" id="contact-name-error">
              {errors.name}
            </Field.ErrorText>
          )}
        </Field.Root>

        <Field.Root required invalid={Boolean(errors.email)}>
          <Field.Label {...labelProps}>EMAIL</Field.Label>
          <Input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            onBlur={(event) =>
              updateFieldError("email", event.currentTarget.value)
            }
            onChange={(event) => {
              if (errors.email) {
                updateFieldError("email", event.currentTarget.value);
              }
            }}
            height="50px"
            width="100%"
            {...fieldStyles}
          />
          {errors.email && (
            <Field.ErrorText fontSize="lg" id="contact-email-error">
              {errors.email}
            </Field.ErrorText>
          )}
        </Field.Root>
      </Grid>

      {/* Service */}
      <Select.Root
        collection={serviceOptions}
        name="service"
        defaultValue={["Not sure yet - let's discuss!"]}
        required
        size="lg"
        width="100%"
        textAlign="left"
        mt={6}
      >
        <Select.HiddenSelect />
        <Select.Label {...labelProps}>I’M INTERESTED IN...</Select.Label>
        <Select.Control>
          <Select.Trigger height="50px" {...fieldStyles}>
            <Select.ValueText placeholder="Select a service" />
          </Select.Trigger>
          <Select.IndicatorGroup>
            <Select.Indicator />
          </Select.IndicatorGroup>
        </Select.Control>
        <Portal>
          <Select.Positioner>
            <Select.Content>
              {serviceOptions.items.map((item) => (
                <Select.Item item={item} key={item.value}>
                  {item.label}
                  <Select.ItemIndicator />
                </Select.Item>
              ))}
            </Select.Content>
          </Select.Positioner>
        </Portal>
      </Select.Root>

      {/* Message */}
      <Field.Root mt={6}>
        <Field.Label {...labelProps}>MESSAGE</Field.Label>
        <Textarea
          id="contact-message"
          name="message"
          minH="150px"
          resize="vertical"
          py="12px"
          {...fieldStyles}
        />
      </Field.Root>

      {/* Submit */}
      <Button
        type="submit"
        mt={8}
        h="52px"
        px="34px"
        loading={status === "sending"}
        bg="brand.500"
        color="white"
        borderRadius="8px"
        fontWeight="700"
        _hover={{ filter: "brightness(1.1)" }}
        _active={{ transform: "translateY(1px)" }}
      >
        SEND MESSAGE
        <LuArrowRight style={{ transition: "transform 0.2s ease" }} />
      </Button>

      {status === "error" && (
        <Text mt={4} color="red.600" fontWeight="600" role="alert">
          Sorry, something went wrong. Please try again.
        </Text>
      )}
    </chakra.form>
  );
}