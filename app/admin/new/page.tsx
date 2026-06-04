import { getUserProfile } from "@/lib/actions/auth.actions";
import AddNewEventForm from "./_components/add-new-event-form";

const NewEventPage = async () => {
  const user = await getUserProfile();

  return (
    <div className="flex h-full items-center justify-center gap-8 p-10 pt-6">
      {/* Formularz tworzenia wydarzenia */}
      <AddNewEventForm userName={user?.firstName + " " + user?.lastName} />
    </div>
  );
};

export default NewEventPage;
