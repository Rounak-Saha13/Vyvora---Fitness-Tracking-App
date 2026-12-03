import React from "react";
import styled from "styled-components";
import {
  AddRounded,
  BoltRounded,
  FitnessCenterRounded,
  SaveRounded,
} from "@mui/icons-material";
import { CircularProgress } from "@mui/material";

const Card = styled.div`
  flex: 1;
  min-width: 0;
  padding: 20px;
  border: 1px solid rgba(148, 163, 184, 0.16);
  border-radius: 20px;
  box-shadow: 0 16px 34px rgba(35, 55, 92, 0.09);
  background:
    radial-gradient(circle at 100% 0%, rgba(59, 130, 246, 0.09), transparent 120px),
    #ffffff;
  display: flex;
  flex-direction: column;
  gap: 14px;
  @media (max-width: 600px) {
    padding: 16px;
  }
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`;

const TitleGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const HeaderIcon = styled.div`
  width: 38px;
  height: 38px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  color: #2563eb;
  background: #eff6ff;
`;

const Title = styled.div`
  font-weight: 600;
  font-size: 16px;
  color: #172033;
  @media (max-width: 600px) {
    font-size: 14px;
  }
`;

const Status = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: #16a34a;
  font-size: 11px;
  font-weight: 700;
`;

const Templates = styled.div`
  display: flex;
  gap: 7px;
  overflow-x: auto;
  padding-bottom: 1px;
`;

const TemplateButton = styled.button`
  border: 1px solid #e2e8f0;
  border-radius: 999px;
  height: 32px;
  padding: 0 10px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  white-space: nowrap;
  color: #64748b;
  background: #f8fafc;
  font-family: "Poppins", sans-serif;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
  transition: 180ms ease;

  &:hover {
    color: #2563eb;
    border-color: #bfdbfe;
    background: #eff6ff;
    transform: translateY(-1px);
  }
`;

const Editor = styled.div`
  min-height: 260px;
  border: 1px solid #dbe6f3;
  border-radius: 16px;
  overflow: hidden;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.98), rgba(248, 251, 255, 0.98));
  box-shadow:
    0 14px 28px rgba(37, 99, 235, 0.08),
    inset 0 1px 0 rgba(255, 255, 255, 0.9);
`;

const EditorToolbar = styled.div`
  height: 42px;
  padding: 0 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #edf2f7;
  background: #ffffff;
`;

const WindowDots = styled.div`
  display: flex;
  gap: 5px;

  span {
    width: 22px;
    height: 4px;
    border-radius: 999px;
  }

  span:nth-child(1) { background: #60a5fa; }
  span:nth-child(2) { background: #a78bfa; }
  span:nth-child(3) { background: #fb7185; }
`;

const EditorType = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  color: #64748b;
  font-family: "Poppins", "Segoe UI", sans-serif;
  font-size: 11px;
  font-weight: 700;
`;

const TextArea = styled.textarea`
  width: 100%;
  min-height: 218px;
  box-sizing: border-box;
  resize: vertical;
  border: 0;
  outline: 0;
  padding: 16px 18px 16px 56px;
  color: #26344d;
  caret-color: #2563eb;
  background:
    linear-gradient(90deg, #eff5fc 0, #eff5fc 42px, transparent 42px),
    repeating-linear-gradient(
      180deg,
      transparent 0,
      transparent 27px,
      rgba(148, 163, 184, 0.11) 28px
    );
  background-size: 100% 100%, 100% 28px;
  font-family: "Poppins", "Segoe UI", sans-serif;
  font-size: 14px;
  line-height: 28px;
  letter-spacing: 0;

  &::placeholder {
    color: #a1adbf;
  }

  &:focus {
    background-color: #ffffff;
  }
`;

const EditorFooter = styled.div`
  height: 36px;
  padding: 0 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-top: 1px solid #edf2f7;
  color: #94a3b8;
  background: #ffffff;
  font-family: "Poppins", "Segoe UI", sans-serif;
  font-size: 10px;
`;

const SaveButton = styled.button`
  width: 100%;
  min-height: 46px;
  border: 0;
  border-radius: 12px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: #ffffff;
  background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
  box-shadow: 0 12px 22px rgba(37, 99, 235, 0.24);
  font-family: "Poppins", sans-serif;
  font-size: 13px;
  font-weight: 800;
  cursor: pointer;
  transition: 180ms ease;

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 16px 26px rgba(37, 99, 235, 0.32);
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.65;
  }
`;

const templates = {
  Legs: `#Legs\n-Back Squat\n-5 sets X 15 reps\n-30 kg\n-10 min`,
  Cardio: `#Cardio\n-Treadmill Run\n-1 session\n-5 km\n-30 min`,
  Push: `#Push\n-Bench Press\n-4 sets X 10 reps\n-20 kg\n-12 min`,
  Pull: `#Pull\n-Lat Pulldown\n-4 sets X 12 reps\n-25 kg\n-12 min`,
  Core: `#Core\n-Plank\n-3 sets X 45 reps\n-0 kg\n-8 min`,
  "Full Body": `#Full Body\n-Burpees\n-4 sets X 12 reps\n-0 kg\n-15 min`,
  Yoga: `#Yoga\n-Sun Salutation\n-3 sets X 5 reps\n-0 kg\n-20 min`,
  HIIT: `#HIIT\n-Jump Squats\n-5 sets X 20 reps\n-0 kg\n-15 min`,
};

const AddWorkout = ({ workout, setWorkout, addNewWorkout, buttonLoading }) => {
  const applyTemplate = (category) => setWorkout(templates[category]);
  const lineCount = workout ? workout.split("\n").length : 0;

  return (
    <Card>
      <Header>
        <TitleGroup>
          <HeaderIcon>
            <FitnessCenterRounded sx={{ fontSize: 20 }} />
          </HeaderIcon>
          <Title>Workout Builder</Title>
        </TitleGroup>
        <Status>
          <BoltRounded sx={{ fontSize: 13 }} />
          Ready
        </Status>
      </Header>

      <Templates>
        {Object.keys(templates).map((category) => (
          <TemplateButton
            key={category}
            type="button"
            onClick={() => applyTemplate(category)}
          >
            <AddRounded sx={{ fontSize: 14 }} />
            {category}
          </TemplateButton>
        ))}
      </Templates>

      <Editor>
        <EditorToolbar>
          <WindowDots>
            <span />
            <span />
            <span />
          </WindowDots>
          <EditorType>
            <FitnessCenterRounded sx={{ fontSize: 12 }} />
            workout.txt
          </EditorType>
        </EditorToolbar>
        <TextArea
          aria-label="Workout details"
          placeholder={"#Category\n-Workout Name\n-Sets X Reps\n-Weight\n-Duration"}
          value={workout}
          onChange={(event) => setWorkout(event.target.value)}
          spellCheck="false"
        />
        <EditorFooter>
          <span>Ln 1 · Col 1</span>
          <span>{lineCount} lines · {workout.length} chars</span>
        </EditorFooter>
      </Editor>

      <SaveButton
        type="button"
        onClick={addNewWorkout}
        disabled={buttonLoading}
      >
        {buttonLoading ? (
          <CircularProgress size={16} sx={{ color: "inherit" }} />
        ) : (
          <SaveRounded sx={{ fontSize: 18 }} />
        )}
        {buttonLoading ? "Saving workout..." : "Save workout"}
      </SaveButton>
    </Card>
  );
};

export default AddWorkout;
