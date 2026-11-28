import { Box, Heading, Link, Text } from "@chakra-ui/react";
import Image from "next/image";
import ContactForm from "../features/contact/form";

export default function ContactRoute() {
    return (
        <Box minHeight="100vh" backgroundColor="secondary.300">
      <Box maxW="1500px" mx="auto" backgroundColor="secondary.300" py={{ base: 4, md: 12, lg: 16 }} px={{ base: 4, lg: 16 }} textAlign="center" >
        <Heading color="gray.800" fontSize={{ base: "4xl", md: "7xl" }} as="h1" m={8} textAlign="center" style={{ WebkitTextStroke: "1px currentColor" }}>
            CONTACT ME
        </Heading>
        <Text color="brand.500" fontSize={{ base: "2xl", lg: "4xl" }} fontWeight="bold" textAlign="center" letterSpacing="tight" style={{ WebkitTextStroke: "1px currentColor" }}>
            READY TO GET STARTED? LET’S WORK TOGETHER.
        </Text>

        <ContactForm />


            <Link href="https://www.instagram.com/alexleesfitness" target="_blank" rel="noopener noreferrer" mt={8}>
            <Image
              src="/instagram-white-icon.svg"
              alt="Instagram"
              width={40}
              height={40}
            />
              </Link>
      </Box>
        </Box>
    )};