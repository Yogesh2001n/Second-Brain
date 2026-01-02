import { useState } from "react";

import { Button } from "../components/ui/Button";
import { ShareIcon } from "../icons/ShareIcon";
import { PlusIcon } from "../icons/PlusIcon";
import { Card } from "../components/Card";
import { CreateContentModal } from "../components/createContentModal";
import { SideBar } from "../components/SideBar";
import { useContent } from "../hooks/useContent";
import { Logo } from "../icons/Logo";

export function Dashboard() {
  const [modalOpen, setModalOpen] = useState(false);
  const [deleted, setdeleted] = useState(false);
  const { contents, deleteContent } = useContent({ open: modalOpen });

  return (
    <>
      <div className="flex">
        <SideBar />
        <CreateContentModal
          open={modalOpen}
          onClose={() => {
            setModalOpen(false);
          }}
        />
        <div className="p-4 w-screen">
          <div className="text-purple-500 flex  items-center ">
            <Logo size="3xl" />
            <h1 className="text-6xl mt-2 font-bebas"> Second Brain</h1>
          </div>
          <div className="flex justify-end gap-4">
            <Button
              onClick={() => setModalOpen(true)}
              variant="secondary"
              size="md"
              text="Add content"
              startIcon={<PlusIcon size="md" />}
            ></Button>
            <Button
              variant="primary"
              size="md"
              text="Share Brain"
              startIcon={<ShareIcon size="md" />}
            ></Button>
          </div>
          <div className="flex gap-4 mt-10 flex-wrap">
            {contents.map(({ _id, type, link, title }) => (
              <Card
                key={_id}
                id={_id}
                onDelete={deleteContent}
                type={type}
                title={title}
                link={link}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
