import {
    Container,
    Box,
    Center,
    VStack,
    HStack,
    Flex,
    Button,
    Link,
    List,
    ListItem,
    Heading,
    Menu,
    MenuButton,
    MenuList,
    MenuItem
} from '@chakra-ui/react'
import { ChevronRightIcon } from '@chakra-ui/icons'
import { IoLogoGithub, IoLogoInstagram } from 'react-icons/io5'
import NextLink from 'next/link'
import Layout from '../components/layouts/article'
import { AboutCardText, AboutCardImage } from '../components/about-card'
import AnimatedBox from '../components/animated-box'
import Paragraph from '../components/paragraph'
import SponsorBlock from '../components/sponsor-block'
import Date from '../components/date'
import FAQ from '../components/faq'

const Index = () => {
    return (
        <Layout>
            <Container maxW="container.lg">
                <Center>
                    <Heading as="h3" variant="title" mb={2}>
                        Registration is now open!
                    </Heading>
                </Center>

                <Container>
                    <AnimatedBox delay={0.1}>
                        <Date
                            date="January 16-17, 2027"
                            raindate="January 23-24, 2027"
                        />
                    </AnimatedBox>
                </Container>

                <AnimatedBox delay={0.15}>
                    <Box mb={4}>
                        <Flex
                            direction={{ base: 'column', md: 'row' }}
                            align="center"
                            justify="center"
                            wrap="wrap"
                            gap={{ base: 3, md: 6 }}
                        >
                            {/* Adult Volunteers (left on desktop) */}
                            <Menu isLazy>
                                <MenuButton
                                    as={Button}
                                    bg="cardinal"
                                    size="lg"
                                    px={6}
                                    flexShrink={0}
                                    minW={{ md: '230px' }}
                                    order={{ base: 2, md: 1 }}
                                    w={{ base: 'full', md: 'auto' }}
                                >
                                    <Flex align="center" justify="center" gap={2}>
                                        Adult Volunteers
                                        <ChevronRightIcon />
                                    </Flex>
                                </MenuButton>

                                <MenuList zIndex={5}>
                                    <MenuItem
                                        as="a"
                                        href="https://www.signupgenius.com/go/60B054DAAAA2CA6FF2-65598337-hack#/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        Sign up as an Adult Volunteer
                                    </MenuItem>

                                    <MenuItem
                                        as="a"
                                        href="https://www.signupgenius.com/go/60B054DAAAA2CA6FF2-65598553-hack#/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        Sign up as a Judge
                                    </MenuItem>

                                    <MenuItem
                                        as="a"
                                        href="https://www.signupgenius.com/go/60B054DAAAA2CA6FF2-65598641-hack#/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        Sign up as a Mentor
                                    </MenuItem>
                                </MenuList>
                            </Menu>

                            {/* Register Here (center on desktop, top on phones) */}
                            <Button
                                as={NextLink}
                                href="https://www.eventbrite.com/e/hackbi-x-tickets-1999722381474?dsrp_sid=2602b90e-82a8-436d-88db-b7469d621041&aff=ebdssbdestsearch"
                                target="_blank"
                                rel="noopener noreferrer"
                                rightIcon={<ChevronRightIcon />}
                                bg="cardinal"
                                size="lg"
                                px={6}
                                flexShrink={0}
                                minW={{ md: '230px' }}
                                order={{ base: 1, md: 2 }}
                                w={{ base: 'full', md: 'auto' }}
                            >
                                Register Here!
                            </Button>

                            {/* Required Forms (right on desktop) */}
                            <Menu isLazy>
                                <MenuButton
                                    as={Button}
                                    bg="cardinal"
                                    size="lg"
                                    px={6}
                                    flexShrink={0}
                                    minW={{ md: '230px' }}
                                    order={3}
                                    w={{ base: 'full', md: 'auto' }}
                                >
                                    <Flex align="center" justify="center" gap={2}>
                                        Required Forms
                                        <ChevronRightIcon />
                                    </Flex>
                                </MenuButton>

                                <MenuList zIndex={5}>
                                    <MenuItem
                                        as="a"
                                        href="/images/forms/guest-permission-form.pdf"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        Guest Permission Form
                                    </MenuItem>

                                    <MenuItem
                                        as="a"
                                        href="/images/forms/cda-permission-for-emergency-care.pdf"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        CDA Permission for Emergency Care
                                    </MenuItem>

                                    <MenuItem
                                        as="a"
                                        href="/forms/overnight-medication-authorization-form.pdf"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        Overnight Medication Authorization Form
                                    </MenuItem>
                                </MenuList>
                            </Menu>
                        </Flex>
                    </Box>
                </AnimatedBox>

                <AnimatedBox delay={0.2}>
                    <Heading as="h3" variant="section-title">
                        What is Hack BI?
                    </Heading>

                    <Box pb={2}>
                        <Paragraph>
                            Hack BI is an annual hackathon for middle and high
                            school students that has been run by the students of
                            Bishop Ireton High School for 10 consecutive years.
                            At HackBI, you will learn new things and collaborate
                            with others to make your ideas come to life. Check
                            out our{' '}
                            <Link as={NextLink} href="/#faq">
                                FAQ
                            </Link>
                            {' '}if you have any questions.
                        </Paragraph>
                    </Box>

                    <VStack>
                        <HStack>
                            <a href="#learn">
                                <AboutCardText
                                    text="Learn"
                                    src="images/about/learn.jpg"
                                />
                            </a>

                            <a href="#unite">
                                <AboutCardText
                                    text="Unite"
                                    src="images/about/collaborate.jpg"
                                />
                            </a>
                        </HStack>

                        <HStack>
                            <a href="#pitch">
                                <AboutCardImage
                                    text="Pitch"
                                    src="images/about/pitch.jpg"
                                />
                            </a>

                            <a href="#celebrate">
                                <AboutCardImage
                                    text="Celebrate"
                                    src="images/about/celebrate.jpg"
                                />
                            </a>
                        </HStack>
                    </VStack>
                </AnimatedBox>

                <FAQ />

                <AnimatedBox delay={0.25}>
                    <Heading as="h3" variant="section-title">
                        Stay Connected with Hack BI
                    </Heading>

                    <List>
                        <ListItem>
                            <Link
                                href="https://github.com/hackbi"
                                target="_blank"
                            >
                                <Button
                                    variant="ghost"
                                    colorScheme="teal"
                                    leftIcon={<IoLogoGithub />}
                                >
                                    @hackbi
                                </Button>
                            </Link>
                        </ListItem>

                        <ListItem>
                            <Link
                                href="https://instagram.com/hackbiofficial"
                                target="_blank"
                            >
                                <Button
                                    variant="ghost"
                                    colorScheme="teal"
                                    leftIcon={<IoLogoInstagram />}
                                >
                                    @hackbiofficial
                                </Button>
                            </Link>    
                        </ListItem>
                    </List>
                </AnimatedBox>

                <AnimatedBox delay={0.3}>
                    <SponsorBlock />
                </AnimatedBox>
            </Container>
        </Layout>
    )
}

export default Index
