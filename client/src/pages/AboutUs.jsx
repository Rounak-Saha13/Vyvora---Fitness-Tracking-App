import React from "react";
import styled from "styled-components";

import {
    FitnessCenter,
    RestaurantMenu,
    QueryStats,
    SmartDisplay,
    Favorite,
    CheckCircle,
    Phone,
    Email,
    LocationOn,
    EmojiEvents,
    DashboardCustomizeRounded,
    SupportAgent
} from "@mui/icons-material";

import { Chip, Stack } from "@mui/material";

const Container = styled.div`
  width: 100%;
  overflow-x: hidden;
`;

const Hero = styled.div`
  height: 430px;
  background: linear-gradient(
      rgba(16, 24, 40, 0.75),
      rgba(16, 24, 40, 0.8)
    ),
    url("https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1600");

  background-size: cover;
  background-position: center;

  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
`;

const HeroContent = styled.div`
  color: white;
  padding: 20px;
`;

const HeroTitle = styled.h1`
  font-size: 58px;
  margin-bottom: 20px;
  font-weight: 700;

  @media (max-width:768px){
    font-size:42px;
  }
`;

const HeroSubtitle = styled.p`
  font-size: 20px;
  opacity: .9;
  max-width:700px;

  @media (max-width:768px){
    font-size:16px;
  }
`;

const Section = styled.div`
  max-width: 1200px;
  margin: auto;
  padding: 70px 25px;
`;

const Title = styled.div`
  display:flex;
  align-items:center;
  gap:12px;

  color:${({ theme }) => theme.primary};

  font-size:34px;
  font-weight:700;

  margin-bottom:25px;
`;

const Text = styled.p`
  color:${({ theme }) => theme.text_secondary};
  line-height:1.9;
  font-size:17px;
`;

const Grid = styled.div`
  display:grid;
  grid-template-columns:repeat(auto-fit,minmax(260px,1fr));
  gap:25px;
  margin-top:35px;
`;

const Card = styled.div`
  background:${({ theme }) => theme.card};
  border-radius:22px;
  padding:30px;
  box-shadow:0 10px 30px rgba(0,0,0,.08);
  transition:.35s;

  &:hover{
    transform:translateY(-8px);
    box-shadow:0 18px 40px rgba(0,0,0,.15);
  }
`;

const CardTitle = styled.div`
  display:flex;
  align-items:center;
  gap:12px;

  font-size:22px;
  font-weight:600;

  color:${({ theme }) => theme.primary};

  margin-bottom:15px;
`;

const ContactCard = styled(Card)`
  text-align:center;
`;

const Footer = styled.div`
  padding:35px;
  text-align:center;

  border-top:1px solid ${({ theme }) => theme.text_secondary}22;

  color:${({ theme }) => theme.text_secondary};

  font-size:15px;
`;

const About = () => {

    return (

        <Container>

            <Hero>

                <HeroContent>

                    <HeroTitle>
                        Vyvora
                    </HeroTitle>

                    <HeroSubtitle>
                        Empowering your fitness journey through intelligent workout tracking,
                        nutrition management and progress analytics.
                    </HeroSubtitle>

                </HeroContent>

            </Hero>

            {/* ABOUT */}

            <Section>

                <Title>
                    <Favorite color="error" />
                    Who We Are
                </Title>

                <Text>

                    <strong>Vyvora</strong> is a modern fitness platform built to help
                    individuals achieve healthier lifestyles through smart technology.

                    Whether you're a beginner taking your first steps into fitness or an
                    experienced athlete striving for new milestones, Vyvora provides
                    everything you need to stay motivated, organized and consistent every
                    day.

                </Text>

            </Section>

            {/* FEATURES */}

            <Section>

                <Title>
                    <DashboardCustomizeRounded fontSize="large" color="primary" />
                    What We Offer
                </Title>

                <Grid>

                    <Card>

                        <CardTitle>
                            <FitnessCenter color="primary" />
                            Workout Tracking
                        </CardTitle>

                        <Text>
                            Log workouts, organize training routines, monitor performance,
                            and build consistency with an intuitive fitness tracker.
                        </Text>

                    </Card>


                    <Card>

                        <CardTitle>
                            <QueryStats color="secondary" />
                            Progress Analytics
                        </CardTitle>

                        <Text>
                            Analyze your fitness journey using insightful statistics,
                            performance reports and visual progress tracking.
                        </Text>

                    </Card>

                    <Card>

                        <CardTitle>
                            <SmartDisplay color="error" />
                            Fitness Tutorials
                        </CardTitle>

                        <Text>
                            Learn proper exercise techniques through curated tutorial videos
                            to improve form and prevent injuries.
                        </Text>

                    </Card>

                </Grid>

            </Section>

            {/* WHY */}

            <Section>

                <Title>
                    <EmojiEvents />
                    Why Choose Vyvora?
                </Title>

                <Stack
                    direction="row"
                    spacing={2}
                    flexWrap="wrap"
                    useFlexGap
                    mt={3}
                >

                    <Chip
                        icon={<CheckCircle />}
                        label="User Friendly"
                        color="primary"
                    />

                    <Chip
                        icon={<CheckCircle />}
                        label="Secure Authentication"
                        color="success"
                    />

                    <Chip
                        icon={<CheckCircle />}
                        label="Responsive Design"
                        color="secondary"
                    />

                    <Chip
                        icon={<CheckCircle />}
                        label="Workout Management"
                    />

                    <Chip
                        icon={<CheckCircle />}
                        label="Progress Insights"
                    />

                    <Chip
                        icon={<CheckCircle />}
                        label="Continuous Improvements"
                    />

                </Stack>

            </Section>

            {/* CONTACT */}

            <Section>

                <Title>
                    <SupportAgent color="primary" />
                    Contact Us
                </Title>

                <Grid>

                    <ContactCard>

                        <CardTitle>
                            <Phone color="primary" />
                            Phone
                        </CardTitle>

                        <Text>
                            +91 9748996248
                        </Text>

                    </ContactCard>

                    <ContactCard>

                        <CardTitle>
                            <Email color="primary" />
                            Email
                        </CardTitle>

                        <Text>
                            support@vyvora.com
                        </Text>

                    </ContactCard>

                    <ContactCard>

                        <CardTitle>
                            <LocationOn color="error" />
                            Location
                        </CardTitle>

                        <Text>
                            Kolkata, West Bengal, India
                        </Text>

                    </ContactCard>

                </Grid>

            </Section>

            <Footer>

                <Favorite
                    sx={{
                        color: "#ff4d6d",
                        fontSize: 18,
                        verticalAlign: "middle",
                        mr: 1
                    }}
                />

                Made with passion for fitness enthusiasts.

                <br /><br />

                © 2026 <strong>Vyvora</strong>. All Rights Reserved.

            </Footer>

        </Container>

    );

};

export default About;