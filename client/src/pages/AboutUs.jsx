import React from "react";
import styled from "styled-components";

import {
    FitnessCenter,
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
  min-height: 100%;
  overflow-x: hidden;
  background: #f5f8fc;
`;

const Hero = styled.div`
  min-height: 390px;
  width: min(100% - 40px, 1440px);
  margin: 20px auto 0;
  padding: 48px;
  box-sizing: border-box;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 30px;
  position: relative;
  overflow: hidden;
  background: linear-gradient(
      100deg,
      rgba(11, 22, 42, 0.9),
      rgba(11, 22, 42, 0.57)
    ),
    url("https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1600");
  background-size: cover;
  background-position: center;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  box-shadow: 0 24px 60px rgba(24, 47, 86, 0.2);

  &::after {
    content: "";
    position: absolute;
    width: 300px;
    height: 300px;
    right: -100px;
    bottom: -180px;
    border: 34px solid rgba(255, 255, 255, 0.1);
    border-radius: 50%;
    pointer-events: none;
  }

  @media (max-width: 640px) {
    min-height: 330px;
    width: calc(100% - 28px);
    margin-top: 14px;
    padding: 28px 22px;
    border-radius: 24px;
  }
`;

const HeroContent = styled.div`
  max-width: 680px;
  position: relative;
  z-index: 1;
  color: white;
`;

const HeroEyebrow = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 18px;
  padding: 8px 12px;
  border: 1px solid rgba(191, 219, 254, 0.32);
  border-radius: 999px;
  color: #dbeafe;
  background: rgba(15, 23, 42, 0.3);
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
`;

const HeroTitle = styled.h1`
  margin: 0;
  font-size: clamp(42px, 7vw, 72px);
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.06em;

  span {
    color: #93c5fd;
  }
`;

const HeroSubtitle = styled.p`
  max-width: 590px;
  margin: 18px 0 0;
  color: rgba(255, 255, 255, 0.78);
  font-size: 16px;
  line-height: 1.75;

  @media (max-width: 640px) {
    font-size: 14px;
  }
`;

const Section = styled.div`
  max-width: 1240px;
  margin: 0 auto;
  padding: 58px 24px;

  @media (max-width: 640px) {
    padding: 40px 18px;
  }
`;

const Title = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 18px;
  color: #172033;
  font-size: clamp(25px, 3vw, 32px);
  font-weight: 800;
  letter-spacing: -0.04em;

  svg {
    color: #2563eb;
    font-size: 29px;
  }
`;

const Text = styled.p`
  margin: 0;
  color: #64748b;
  line-height: 1.8;
  font-size: 14px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
  gap: 18px;
  margin-top: 26px;
`;

const Card = styled.div`
  min-height: 190px;
  padding: 24px;
  border: 1px solid #e8eef6;
  border-radius: 22px;
  background:
    radial-gradient(circle at 100% 0, rgba(59, 130, 246, 0.07), transparent 150px),
    #ffffff;
  box-shadow: 0 12px 30px rgba(35, 55, 92, 0.06);
  transition: transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease;

  &:hover {
    transform: translateY(-5px);
    border-color: #d4e2f5;
    box-shadow: 0 20px 38px rgba(35, 55, 92, 0.12);
  }
`;

const CardTitle = styled.div`
  display: flex;
  align-items: center;
  gap: 11px;
  margin-bottom: 14px;
  color: #172033;
  font-size: 17px;
  font-weight: 800;
  letter-spacing: -0.02em;

  svg {
    flex: 0 0 auto;
    color: #2563eb;
    font-size: 22px;
  }
`;

const ContactCard = styled(Card)`
  min-height: 150px;
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

const WhyTags = styled(Stack)`
  && {
    gap: 12px;
    margin-top: 24px;
  }
`;

const WhyTag = styled(Chip)`
  && {
    height: 42px;
    border: 1px solid ${({ $tone }) => `${$tone}30`};
    border-radius: 14px;
    color: ${({ $tone }) => $tone};
    background: ${({ $tone }) => `${$tone}12`};
    font-weight: 700;
    transition: transform 160ms ease, box-shadow 160ms ease;
  }

  && .MuiChip-icon {
    color: ${({ $tone }) => $tone};
  }

  &&:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 18px ${({ $tone }) => `${$tone}20`};
  }
`;

const Footer = styled.div`
  padding: 28px 20px 34px;
  border-top: 1px solid #e4eaf2;
  color: #64748b;
  text-align: center;
  font-size: 13px;
`;

const About = () => {

    return (

        <Container>

            <Hero>

                <HeroContent>
                    <HeroEyebrow>
                        <FitnessCenter sx={{ fontSize: 15 }} />
                        Built for your everyday progress
                    </HeroEyebrow>

                    <HeroTitle>
                        Vyvora<span>.</span>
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

                <WhyTags
                    direction="row"
                    flexWrap="wrap"
                    useFlexGap
                >

                    <WhyTag
                        icon={<CheckCircle />}
                        label="User Friendly"
                        $tone="#2563eb"
                    />

                    <WhyTag
                        icon={<CheckCircle />}
                        label="Secure Authentication"
                        $tone="#059669"
                    />

                    <WhyTag
                        icon={<CheckCircle />}
                        label="Responsive Design"
                        $tone="#7c3aed"
                    />

                    <WhyTag
                        icon={<CheckCircle />}
                        label="Workout Management"
                        $tone="#ea580c"
                    />

                    <WhyTag
                        icon={<CheckCircle />}
                        label="Progress Insights"
                        $tone="#0891b2"
                    />

                    <WhyTag
                        icon={<CheckCircle />}
                        label="Continuous Improvements"
                        $tone="#db2777"
                    />

                </WhyTags>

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
