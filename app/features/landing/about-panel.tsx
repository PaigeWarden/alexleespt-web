"use client";
import {
  Box,
  Heading,
  HStack,
  VStack,
  Text,
  Button,
} from "@chakra-ui/react";
import AboutMeImage from "../../assets/bent-over-row.webp";
import { useRouter } from "next/navigation";
export default function AboutPanel() {

  const router = useRouter();
  const handleAboutMeClick = () => {
    router.push("/about-me");
  };

  return (
    <Box bg="secondary.300" px={{ base: 6, md: 10, lg: 16 }}
      py={{ base: 8, md: 12, lg: 16 }}>
      <HStack
        maxW="1100px"
        mx="auto"
        align="flex-start"
        gap={{ base: 8, md: 10 }}
        flexDirection={{ base: "column", md: "row" }}
      >
        <Box
          w={{ base: "100%", md: "42%" }}
          h={{ base: "300px", md: "300px" }}
          backgroundImage={`url(${AboutMeImage.src})`}
          backgroundSize={{ base: "cover", md: "cover" }}
          backgroundPosition={{ base: "center 20%", md: "center" }}
          borderRadius="lg"
          flexShrink={0}
        />

        <VStack
          w={{ base: "100%", md: "58%" }}
          align="flex-start"
          gap={4}
        >
          <Heading
            as="h2"
            color="brand.500"
            fontSize={{ base: "lg", md: "xl" }}
            fontWeight="bold"
            letterSpacing="wider"
            mt={3}
          >
            ABOUT ALEX
          </Heading>

          <Text
            color="gray.900"
            fontSize={{ base: "2xl", md: "3xl" }}
            style={{ WebkitTextStroke: "0.75px currentColor" }}
            fontWeight="bold"
            lineHeight="1.2"
          >
            COACH . MENTOR . MOTIVATOR
          </Text>

          <Text
            color="gray.900"
            fontSize={{ base: "md", md: "lg" }}
            lineHeight="1.7"
            width={{ base: "100%", md: "80%" }}
          >
            I am passionate about helping people build strength,
            confidence and healthy habits that last. My coaching is
            built on consistency, discipline and a plan that works
            for you.
          </Text>

          <Button
            mt={2}
            px={8}
            bg="brand.500"
            color="white"
            fontWeight="bold"
            _hover={{ bg: "brand.600" }}
            onClick={handleAboutMeClick}
          >
            LEARN MORE ABOUT ME
          </Button>
        </VStack>
      </HStack>
    </Box>
  );
}