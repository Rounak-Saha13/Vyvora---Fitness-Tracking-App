import React, { useEffect, useState, useCallback } from "react";
import styled from "styled-components";
import { CircularProgress } from "@mui/material";
import {
  getTutorials,
  addTutorial,
  updateTutorial,
  deleteTutorial,
} from "../api";

import TutorialCard from "../components/cards/TutorialCard";
import AddTutorial from "../components/cards/AddTutorial";
import { AutoStoriesRounded, PlayCircleOutlineRounded } from "@mui/icons-material";

const Container = styled.div`
  flex: 1;
  height: 100%;
  display: flex;
  justify-content: center;
  padding: 30px 0 48px;
  overflow-y: auto;
  background:
    radial-gradient(circle at 90% 2%, rgba(0, 122, 255, 0.08), transparent 240px),
    ${({ theme }) => theme.bg};
`;

const Wrapper = styled.div`
  flex: 1;
  max-width: 1400px;
  display: flex;
  flex-direction: column;
  gap: 22px;
  padding: 0 24px;

  @media (max-width: 640px) {
    gap: 16px;
    padding: 0 14px;
  }
`;

const Hero = styled.header`
  min-height: 166px;
  padding: 28px 32px;
  border-radius: 24px;
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  color: #ffffff;
  background: linear-gradient(125deg, #17233c 0%, #243657 65%, #315bc7 130%);
  box-shadow: 0 18px 46px rgba(35, 55, 92, 0.16);

  &::after {
    content: "";
    position: absolute;
    width: 220px;
    height: 220px;
    right: -72px;
    top: -116px;
    border: 30px solid rgba(255, 255, 255, 0.08);
    border-radius: 50%;
  }

  @media (max-width: 640px) {
    min-height: 144px;
    padding: 22px;
  }
`;

const HeroCopy = styled.div`
  position: relative;
  z-index: 1;
`;

const Eyebrow = styled.div`
  display: flex;
  align-items: center;
  gap: 7px;
  margin-bottom: 8px;
  color: #bfdbfe;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
`;

const Header = styled.h1`
  margin: 0;
  font-size: clamp(26px, 4vw, 40px);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.04em;
`;

const Description = styled.p`
  max-width: 550px;
  margin: 10px 0 0;
  color: rgba(255, 255, 255, 0.72);
  font-size: 13px;
  line-height: 1.6;
`;

const HeroStat = styled.div`
  min-width: 108px;
  padding: 16px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 18px;
  position: relative;
  z-index: 1;
  text-align: center;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);

  strong {
    display: block;
    font-size: 28px;
    line-height: 1.1;
  }

  span {
    color: rgba(255, 255, 255, 0.7);
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  @media (max-width: 520px) {
    min-width: 76px;
    padding: 12px;
  }
`;

const CardWrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
  align-items: start;
  justify-content: center;
  gap: 20px;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    gap: 14px;
  }
`;

const LoaderWrapper = styled.div`
  display: flex;
  justify-content: center;
  padding: 60px 0;
`;

const Empty = styled.div`
  grid-column: 1 / -1;
  padding: 24px;
  border: 1px dashed #cbd5e1;
  border-radius: 18px;
  text-align: center;
  color: #64748b;
  background: rgba(255, 255, 255, 0.7);
  font-size: 13px;
  line-height: 1.7;
`;

const Tutorials = ({ onNotify }) => {
  const [tutorials, setTutorials] = useState([]);
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("vyvora-app-token");

  // ================= FETCH =================
  const fetchTutorials = useCallback(async () => {
    setLoading(true);

    try {
      const res = await getTutorials(token);
      setTutorials(res?.data?.tutorials || []);
    } catch (err) {
      onNotify(
        err.response?.data?.message || err.message || "Could not load tutorials.",
        "error"
      );
    } finally {
      setLoading(false);
    }
  }, [onNotify, token]);

  useEffect(() => {
    fetchTutorials();
  }, [fetchTutorials]);

  // ================= ADD =================
  const handleAddTutorial = async (tutorial) => {
    try {
      const res = await addTutorial(token, tutorial);

      if (res?.data?.tutorial) {
        setTutorials((prev) => [...prev, res.data.tutorial]);
      } else {
        await fetchTutorials();
      }
      onNotify("Tutorial added successfully.", "success");
      return true;
    } catch (err) {
      onNotify(
        err.response?.data?.message || err.message || "Could not add tutorial.",
        "error"
      );
      return false;
    }
  };

  // ================= UPDATE =================
  const handleUpdateTutorial = async (id, tutorial) => {
    try {
      const res = await updateTutorial(token, id, tutorial);

      if (res?.data?.tutorial) {
        setTutorials((prev) =>
          prev.map((item) =>
            item._id === id ? res.data.tutorial : item
          )
        );
      } else {
        await fetchTutorials();
      }
      onNotify("Tutorial updated successfully.", "success");
      return true;
    } catch (err) {
      onNotify(
        err.response?.data?.message ||
          err.message ||
          "Could not update tutorial.",
        "error"
      );
      return false;
    }
  };

  // ================= DELETE =================
  const handleDeleteTutorial = async (id) => {
    try {
      await deleteTutorial(token, id);

      setTutorials((prev) =>
        prev.filter((item) => item._id !== id)
      );
      onNotify("Tutorial deleted successfully.", "success");
      return true;
    } catch (err) {
      onNotify(
        err.response?.data?.message ||
          err.message ||
          "Could not delete tutorial.",
        "error"
      );
      return false;
    }
  };

  return (
    <Container>
      <Wrapper>
        <Hero>
          <HeroCopy>
            <Eyebrow>
              <AutoStoriesRounded sx={{ fontSize: 15 }} />
              Learn · Move · Improve
            </Eyebrow>
            <Header>Workout tutorials</Header>
            <Description>
              Build confidence with practical guides for your next training
              session.
            </Description>
          </HeroCopy>
          <HeroStat>
            <strong>{tutorials.length}</strong>
            <span>Guides</span>
          </HeroStat>
        </Hero>

        {loading ? (
          <LoaderWrapper>
            <CircularProgress />
          </LoaderWrapper>
        ) : (
          <>
            <CardWrapper>
              <AddTutorial onAdd={handleAddTutorial} />

              {tutorials.map((tutorial) => (
                <TutorialCard
                  key={tutorial._id}
                  tutorial={tutorial}
                  onUpdate={handleUpdateTutorial}
                  onDelete={handleDeleteTutorial}
                  onNotify={onNotify}
                />
              ))}
            </CardWrapper>

            {tutorials.length === 0 && (
              <Empty>
                <PlayCircleOutlineRounded
                  sx={{ display: "block", mx: "auto", mb: 0.5, color: "#2563eb" }}
                />
                No tutorials available.
                <br />
                Add your first tutorial using the card above.
              </Empty>
            )}
          </>
        )}
      </Wrapper>
    </Container>
  );
};

export default Tutorials;
