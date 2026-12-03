import React, { useState } from "react";
import styled from "styled-components";
import {
  Visibility,
  Edit,
  Delete,
  Save,
  Close,
  PlayArrow,
} from "@mui/icons-material";
import {
  CircularProgress,
  Dialog,
  DialogContent,
  DialogTitle,
} from "@mui/material";

const Card = styled.div`
  width: 100%;
  max-width: 390px;
  justify-self: center;
  min-width: 0;
  display: flex;
  flex-direction: column;
  background: #ffffff;
  border: 1px solid #e8eef6;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 14px 30px rgba(35, 55, 92, 0.08);
  transition: transform 180ms ease, box-shadow 180ms ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 20px 36px rgba(35, 55, 92, 0.13);
  }
`;

const Media = styled.div`
  height: 184px;
  position: relative;
  overflow: hidden;
  background: linear-gradient(135deg, #dbeafe, #e0e7ff);

  &::after {
    content: "";
    position: absolute;
    inset: 45% 0 0;
    background: linear-gradient(transparent, rgba(15, 23, 42, 0.56));
    pointer-events: none;
  }
`;

const Thumbnail = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 350ms ease;

  ${Card}:hover & {
    transform: scale(1.04);
  }
`;

const Category = styled.div`
  position: absolute;
  bottom: 12px;
  left: 14px;
  z-index: 1;
  max-width: calc(100% - 28px);
  overflow: hidden;
  padding: 6px 10px;
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 999px;
  color: #ffffff;
  background: rgba(15, 23, 42, 0.34);
  backdrop-filter: blur(8px);
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-overflow: ellipsis;
  text-transform: uppercase;
  white-space: nowrap;
`;

const Body = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  padding: 18px;
`;

const Title = styled.div`
  display: -webkit-box;
  overflow: hidden;
  color: #172033;
  font-size: 17px;
  font-weight: 800;
  line-height: 1.35;
  letter-spacing: -0.02em;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
`;

const Description = styled.div`
  display: -webkit-box;
  min-height: 54px;
  overflow: hidden;
  margin-top: 7px;
  color: #64748b;
  font-size: 12px;
  line-height: 1.55;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
`;

const ActionBar = styled.div`
  display: flex;
  gap: 8px;
  margin-top: auto;
  padding-top: 16px;
`;

const ActionButton = styled.button`
  min-width: 0;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 9px 8px;
  border: 1px solid ${({ color }) => `${color}24`};
  border-radius: 11px;
  color: ${({ color }) => color};
  background: ${({ color }) => `${color}0D`};
  font-family: inherit;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
  transition: transform 160ms ease, background 160ms ease;

  &:hover {
    transform: translateY(-1px);
    background: ${({ color }) => `${color}18`};
  }
`;

const Input = styled.input`
  box-sizing: border-box;
  width: 100%;
  margin-bottom: 10px;
  padding: 11px 12px;
  border: 1px solid #e2e8f0;
  border-radius: 11px;
  outline: none;
  color: #26344d;
  background: #fbfdff;
  font: inherit;

  &:focus {
    border-color: #60a5fa;
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
  }
`;

const TextArea = styled.textarea`
  box-sizing: border-box;
  width: 100%;
  resize: none;
  margin-bottom: 10px;
  padding: 11px 12px;
  border: 1px solid #e2e8f0;
  border-radius: 11px;
  outline: none;
  color: #26344d;
  background: #fbfdff;
  font: inherit;

  &:focus {
    border-color: #60a5fa;
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
  }
`;

const WatchButton = styled.a`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  margin-top: 18px;
  border-radius: 12px;
  color: #ffffff;
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  padding: 12px;
  font-size: 13px;
  font-weight: 700;
  box-shadow: 0 9px 18px rgba(37, 99, 235, 0.2);
  transition: transform 160ms ease, box-shadow 160ms ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 12px 22px rgba(37, 99, 235, 0.28);
  }
`;

const ModalIntro = styled.p`
  margin: 0 0 18px;
  color: #64748b;
  font-size: 13px;
  line-height: 1.6;
`;

const FormFields = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const FieldLabel = styled.label`
  display: block;
  margin-bottom: 5px;
  color: #475569;
  font-size: 11px;
  font-weight: 700;
`;

const ModalActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding: 14px 24px 20px;
`;

const ModalButton = styled.button`
  min-width: 108px;
  min-height: 40px;
  padding: 0 14px;
  border: 1px solid ${({ $danger, $primary }) =>
    $danger ? "#fecaca" : $primary ? "transparent" : "#e2e8f0"};
  border-radius: 11px;
  color: ${({ $danger, $primary }) =>
    $danger ? "#dc2626" : $primary ? "#ffffff" : "#64748b"};
  background: ${({ $danger, $primary }) =>
    $danger
      ? "#fff7f7"
      : $primary
        ? "linear-gradient(135deg, #3b82f6, #1d4ed8)"
        : "#ffffff"};
  font-family: inherit;
  font-size: 12px;
  font-weight: 800;
  cursor: pointer;
  transition: transform 160ms ease, box-shadow 160ms ease;

  &:hover:not(:disabled) {
    transform: translateY(-1px);
    box-shadow: 0 6px 14px rgba(35, 55, 92, 0.1);
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }
`;

const ConfirmationIcon = styled.div`
  width: 42px;
  height: 42px;
  margin-bottom: 12px;
  border-radius: 14px;
  display: grid;
  place-items: center;
  color: #dc2626;
  background: #fef2f2;
`;

const TutorialCard = ({
  tutorial,
  onUpdate,
  onDelete,
  onNotify,
}) => {
  const [mode, setMode] = useState("normal");
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const [form, setForm] = useState({
    title: tutorial.title,
    description: tutorial.description,
    category: tutorial.category,
    thumbnail: tutorial.thumbnail,
    videoUrl: tutorial.videoUrl,
  });

  const handleChange = (e) => {
    setForm((current) => ({
      ...current,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSave = async () => {
    const hasMissingField = Object.values(form).some(
      (value) => typeof value !== "string" || !value.trim()
    );
    if (hasMissingField) {
      onNotify("Complete all tutorial details before saving.", "error");
      return;
    }

    setSaving(true);
    try {
      const updated = await onUpdate(tutorial._id, form);
      if (updated) setEditOpen(false);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      const deleted = await onDelete(tutorial._id);
      if (deleted) setDeleteOpen(false);
    } finally {
      setDeleting(false);
    }
  };

  const card = mode === "view" ? (
      <Card>
        <Media>
          <Thumbnail src={tutorial.thumbnail} alt={tutorial.title} />
          <Category>{tutorial.category}</Category>
        </Media>

        <Body>
          <Title>{tutorial.title}</Title>

          <Description>
            {tutorial.description}
          </Description>

          <WatchButton
            href={tutorial.videoUrl}
            target="_blank"
            rel="noreferrer"
          >
            <PlayArrow />
            Watch Tutorial
          </WatchButton>

          <ActionBar>
            <ActionButton
              color="#6c757d"
              onClick={() => setMode("normal")}
            >
              <Close fontSize="small" />
              Close
            </ActionButton>
          </ActionBar>
        </Body>
      </Card>
  ) : (
    <Card>
      <Media>
        <Thumbnail src={tutorial.thumbnail} alt={tutorial.title} />
        <Category>{tutorial.category}</Category>
      </Media>

      <Body>
        <Title>{tutorial.title}</Title>

        <Description>
          {tutorial.description.length > 90
            ? tutorial.description.substring(0, 90) + "..."
            : tutorial.description}
        </Description>

        <ActionBar>
          <ActionButton
            color="#0d6efd"
            onClick={() => setMode("view")}
          >
            <Visibility fontSize="small" />
            View
          </ActionButton>

          <ActionButton
            color="#b45309"
            onClick={() => setEditOpen(true)}
          >
            <Edit fontSize="small" />
            Edit
          </ActionButton>

          <ActionButton
            color="#dc2626"
            onClick={() => setDeleteOpen(true)}
          >
            <Delete fontSize="small" />
            Delete
          </ActionButton>
        </ActionBar>
      </Body>
    </Card>
  );

  return (
    <>
      {card}

      <Dialog
        open={editOpen}
        onClose={() => !saving && setEditOpen(false)}
        fullWidth
        maxWidth="sm"
        aria-labelledby={`edit-tutorial-title-${tutorial._id}`}
      >
        <DialogTitle
          id={`edit-tutorial-title-${tutorial._id}`}
          sx={{ color: "#172033", fontWeight: 800, pb: 0.5 }}
        >
          Edit tutorial
        </DialogTitle>
        <DialogContent sx={{ pt: "8px !important" }}>
          <ModalIntro>
            Update the same details used when this tutorial was created.
          </ModalIntro>
          <FormFields>
            <div>
              <FieldLabel htmlFor={`title-${tutorial._id}`}>Title</FieldLabel>
              <Input
                id={`title-${tutorial._id}`}
                name="title"
                value={form.title}
                onChange={handleChange}
                autoFocus
              />
            </div>
            <div>
              <FieldLabel htmlFor={`description-${tutorial._id}`}>
                Description
              </FieldLabel>
              <TextArea
                id={`description-${tutorial._id}`}
                rows={3}
                name="description"
                value={form.description}
                onChange={handleChange}
              />
            </div>
            <div>
              <FieldLabel htmlFor={`category-${tutorial._id}`}>
                Category
              </FieldLabel>
              <Input
                id={`category-${tutorial._id}`}
                name="category"
                value={form.category}
                onChange={handleChange}
              />
            </div>
            <div>
              <FieldLabel htmlFor={`thumbnail-${tutorial._id}`}>
                Thumbnail URL
              </FieldLabel>
              <Input
                id={`thumbnail-${tutorial._id}`}
                name="thumbnail"
                value={form.thumbnail}
                onChange={handleChange}
              />
            </div>
            <div>
              <FieldLabel htmlFor={`video-url-${tutorial._id}`}>
                Video URL
              </FieldLabel>
              <Input
                id={`video-url-${tutorial._id}`}
                name="videoUrl"
                value={form.videoUrl}
                onChange={handleChange}
              />
            </div>
          </FormFields>
        </DialogContent>
        <ModalActions>
          <ModalButton
            type="button"
            disabled={saving}
            onClick={() => setEditOpen(false)}
          >
            Cancel
          </ModalButton>
          <ModalButton
            type="button"
            $primary
            disabled={saving}
            onClick={handleSave}
          >
            {saving ? <CircularProgress size={15} sx={{ color: "#fff" }} /> : <Save fontSize="small" />}
            {saving ? "Saving..." : "Save changes"}
          </ModalButton>
        </ModalActions>
      </Dialog>

      <Dialog
        open={deleteOpen}
        onClose={() => !deleting && setDeleteOpen(false)}
        fullWidth
        maxWidth="xs"
        aria-labelledby={`delete-tutorial-title-${tutorial._id}`}
      >
        <DialogContent sx={{ pt: "24px !important" }}>
          <ConfirmationIcon>
            <Delete />
          </ConfirmationIcon>
          <DialogTitle
            id={`delete-tutorial-title-${tutorial._id}`}
            sx={{ p: 0, color: "#172033", fontWeight: 800 }}
          >
            Delete this tutorial?
          </DialogTitle>
          <ModalIntro style={{ marginTop: 10, marginBottom: 0 }}>
            <span>
              “{tutorial.title}” will be permanently removed. This action
              cannot be undone.
            </span>
          </ModalIntro>
        </DialogContent>
        <ModalActions>
          <ModalButton
            type="button"
            disabled={deleting}
            onClick={() => setDeleteOpen(false)}
          >
            Keep tutorial
          </ModalButton>
          <ModalButton
            type="button"
            $danger
            disabled={deleting}
            onClick={handleDelete}
          >
            {deleting ? (
              <CircularProgress size={15} sx={{ color: "#dc2626" }} />
            ) : (
              <Delete fontSize="small" />
            )}
            {deleting ? "Deleting..." : "Delete"}
          </ModalButton>
        </ModalActions>
      </Dialog>
    </>
  );
};

export default TutorialCard;