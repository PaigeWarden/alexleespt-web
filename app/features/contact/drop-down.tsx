"use client";

import { createListCollection, Portal, Select } from "@chakra-ui/react";

const serviceOptions = createListCollection({
  items: [
    {
      label: "Not sure yet - let's discuss!",
      value: "Not sure yet - let's discuss!",
    },
    { label: "1 to 1 Personal Training", value: "1 to 1 Personal Training" },
    { label: "Online Coach", value: "Online Coach" },
    { label: "Group Training", value: "Group Training" },
    { label: "Hybrid Coaching", value: "Hybrid Coaching" },
    { label: "Rider Strength & Conditioning", value: "Rider Strength & Conditioning" },
  ],
});

export default function DropDown() {
  return (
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
      <Select.Label
        color="gray.900"
        fontWeight="bold"
        fontSize={{ base: "md", lg: "lg" }}
        letterSpacing="tight"
        mb={2}
      >
        I’M INTERESTED IN...
      </Select.Label>
      <Select.Control>
        <Select.Trigger
          height="50px"
          bg="#f6eff1"
          border="2px solid transparent"
          borderRadius="8px"
          color="gray.800"
          fontSize="1.05rem"
          px="14px"
          _focus={{
            outline: "none",
            borderColor: "brand.500",
            boxShadow: "0 0 0 3px rgba(176, 0, 63, 0.15)",
          }}
          _focusVisible={{
            outline: "none",
            borderColor: "brand.500",
            boxShadow: "0 0 0 3px rgba(176, 0, 63, 0.15)",
          }}
        >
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
  );
}