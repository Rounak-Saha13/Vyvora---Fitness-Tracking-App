import React, { useEffect, useState } from "react";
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

const Container = styled.div`
  flex: 1;
  height: 100%;
  display: flex;
  justify-content: center;
  padding: 22px 0px;
  overflow-y: auto;
`;

const Wrapper = styled.div`
  flex: 1;
  max-width: 1600px;
  display: flex;
  flex-direction: column;
  padding: 0px 16px;
`;

const Header = styled.div`
  font-size: 30px;
  font-weight: 700;
  color: ${({ theme }) => theme.primary};
  margin-bottom: 8px;
`;

const Description = styled.div`
  font-size: 15px;
  color: ${({ theme }) => theme.text_secondary};
  margin-bottom: 28px;
`;

const CardWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  align-items: flex-start;

  @media (max-width: 600px) {
    justify-content: center;
    gap: 14px;
  }
`;

const LoaderWrapper = styled.div`
  display: flex;
  justify-content: center;
  padding: 60px 0;
`;

const Empty = styled.div`
  margin-top: 40px;
  text-align: center;
  color: ${({ theme }) => theme.text_secondary};
  font-size: 16px;
`;

const Tutorials = () => {
  const [tutorials, setTutorials] = useState([]);
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("vyvora-app-token");

  // ================= FETCH =================
  const fetchTutorials = async () => {
    setLoading(true);

    try {
      const res = await getTutorials(token);
      setTutorials(res?.data?.tutorials || []);
    } catch (err) {
      console.log(err);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchTutorials();
  }, []);

  // ================= ADD =================
  const handleAddTutorial = async (tutorial) => {
    try {
      const res = await addTutorial(token, tutorial);

      // If backend returns created tutorial
      if (res?.data?.tutorial) {
        setTutorials((prev) => [...prev, res.data.tutorial]);
      } else {
        fetchTutorials();
      }
    } catch (err) {
      console.log(err);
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
        fetchTutorials();
      }
    } catch (err) {
      console.log(err);
    }
  };

  // ================= DELETE =================
  const handleDeleteTutorial = async (id) => {
    try {
      await deleteTutorial(token, id);

      setTutorials((prev) =>
        prev.filter((item) => item._id !== id)
      );
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <Container>
      <Wrapper>
        <Header>Workout Tutorials</Header>

        <Description>
          Browse, create, update and manage workout tutorials for
          your fitness journey.
        </Description>

        {loading ? (
          <LoaderWrapper>
            <CircularProgress />
          </LoaderWrapper>
        ) : (
          <>
            <CardWrapper>
              {/* Add Tutorial Card */}
              <AddTutorial onAdd={handleAddTutorial} />

              {/* Tutorial Cards */}
              {tutorials.map((tutorial) => (
                <TutorialCard
                  key={tutorial._id}
                  tutorial={tutorial}
                  onUpdate={handleUpdateTutorial}
                  onDelete={handleDeleteTutorial}
                />
              ))}
            </CardWrapper>

            {tutorials.length === 0 && (
              <Empty>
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