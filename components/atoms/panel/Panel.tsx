// import { Box, Text, VStack, Heading, Icon, Link } from "@chakra-ui/react";
// import { FaArrowRight } from "react-icons/fa";
// import Image from "next/image";

// interface PanelProps {
//   title: string;
//   description: string;
//   link: {
//     icon: { url: string; alt: string };
//     text: string;
//     href: string;
//   };
// }

// export default function Panel({ title, description, link }: PanelProps) {
//   return (
//     <Box
//       bg="secondary.100"
//       borderRadius="md"
//       p={4}
//       borderColor="brand.500"
//       minHeight="200px"
//       maxWidth={{ base: "350px", md: "280px", lg:"260px" }}
//       filter="drop-shadow(10px 10px 4px rgba(0, 0, 0, 0.25))"
//       mt={4}
//     >
//       <VStack gap={2} align="stretch" h="100%">
//         <Box display="flex" justifyContent="center">
//           <Image
//             src={link.icon.url}
//             alt={link.icon.alt}
//             width={50}
//             height={50}
//           />
//         </Box>
//         <Box
//           // h={{ base: "auto", md: "110px" }}
//           overflow={{ base: "visible", md: "hidden" }}
//           w="100%"
//           p={{base: 4, md: 2}}
//         >
//           <Heading
//             as="h3"
//             alignSelf="start"
//             minH="3.6"
//             size="lg"
//             color="gray.700"
//             lineHeight="1.2"
//           >
//             {title}
//           </Heading>
//           <Text color="gray.700" fontSize="md" lineHeight="1.2" mt={2} alignSelf="end">
//             {description}
//           </Text>
//         </Box>

//       <Link
//           mt="auto"
//           alignSelf="start"
//           color="brand.500"
//           fontWeight="bold"
//           href={link.href}
//           textDecoration="underline"
//           textUnderlineOffset="3px"
//           textDecorationThickness="2px"
//           px={4}
//           py={2}
//         >
//           {link.text}
//           <Icon ml={1}>
//             <FaArrowRight color="brand.500" />
//           </Icon>
//         </Link>
//       </VStack>
//     </Box>
//   );
// }

import {
  Box,
  Flex,
  Heading,
  Icon,
  LinkBox,
  LinkOverlay,
  Text,
} from "@chakra-ui/react";
import { FaArrowRight } from "react-icons/fa";
import Image from "next/image";

interface PanelProps {
  title: string;
  description: string;
  link: {
    icon: { url: string; alt: string };
    text: string;
    href: string;
  };
}

export default function Panel({ title, description, link }: PanelProps) {
  return (
    <LinkBox
      as="article"
      className="group"
      display="flex"
      flexDirection="column"
      h="100%"
      bg="secondary.100"
      borderRadius="12px"
      p="28px"
      boxShadow="0 6px 20px rgba(43, 42, 45, 0.10)"
      transition="transform 0.2s ease, box-shadow 0.2s ease"
      _hover={{
        transform: "translateY(-4px)",
        boxShadow: "0 12px 28px rgba(43, 42, 45, 0.18)",
      }}
    >
      {/* Your existing icon, unchanged, now left-aligned with the text */}
      <Box mb="18px">
        <Image
          src={link.icon.url}
          alt={link.icon.alt}
          width={50}
          height={50}
          style={{ height: "auto" }}
        />
      </Box>

      <Heading
        as="h3"
        textTransform="uppercase"
        fontSize="1.25rem"
        fontWeight="700"
        lineHeight="1.15"
        color="gray.800"
        minH={{ lg: "2.3em" }} // keeps descriptions aligned on desktop
        mb="10px"
      >
        {title}
      </Heading>

      <Text color="gray.700" fontSize="1.02rem" lineHeight="1.5" mb="24px">
        {description}
      </Text>

      {/* Pinned to the bottom of every card */}
      <Flex
        mt="auto"
        align="center"
        gap="8px"
        color="brand.500"
        fontWeight="700"
        textTransform="uppercase"
        letterSpacing="0.04em"
        fontSize="0.95rem"
      >
        <LinkOverlay
          href={link.href}
          textDecoration="underline"
          textUnderlineOffset="4px"
          textDecorationThickness="2px"
        >
          {link.text}
        </LinkOverlay>
        <Icon
          transition="transform 0.2s ease"
          _groupHover={{ transform: "translateX(4px)" }}
        >
          <FaArrowRight />
        </Icon>
      </Flex>
    </LinkBox>
  );
}