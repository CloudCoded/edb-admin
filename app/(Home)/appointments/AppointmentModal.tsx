import React from "react";
import { Button } from "@heroui/react";
// import { cn } from "@/lib/utils";
import { Modal, ModalContent, ModalBody } from "@heroui/react";
import { HiLocationMarker } from "react-icons/hi";
// import { useDeletePatient } from "@/hooks/patient";
// import { addToast } from "@heroui/react";

interface AppointmentModalProps {
  appointment: any;
  isOpen: boolean;
  onClose: () => void;
}

const AppointmentModal: React.FC<AppointmentModalProps> = ({
  appointment,
  isOpen,
  onClose,
}) => {
  //   const { isPending, patientMutate } = useDeletePatient();
  // const members = [
  //   { name: "Ola Dayo", role: "Father", hospital: "Alifort Hospital" },
  //   { name: "Ola Dayo", role: "Father", hospital: "Alifort Hospital" },
  //   { name: "Ola Dayo", role: "Father", hospital: "Alifort Hospital" },
  // ];

  // const coCarers = [
  //   { name: "Opeyemi Bolu", email: "BisiColeen12@gmail.com" },
  //   { name: "Opeyemi Bolu", email: "BisiColeen12@gmail.com" },
  //   { name: "Opeyemi Bolu", email: "BisiColeen12@gmail.com" },
  // ];

  // const renderMember = (member: any, index: number) => (
  //   <div
  //     key={index}
  //     className="flex justify-between items-center bg-white p-2 rounded-[5px]"
  //   >
  //     <p className="flex flex-col font-semibold">
  //       {member.name}
  //       <span className="text-[10px] font-normal">Hospital assigned:</span>
  //     </p>
  //     <p className="flex flex-col text-right">
  //       {member.role}
  //       <span className="text-lite-primary text-[10px]">{member.hospital}</span>
  //     </p>
  //   </div>
  // );

  // const renderCoCarer = (carer: any, index: number) => (
  //   <div
  //     key={index}
  //     className="flex justify-between items-center bg-white p-2 rounded-[5px]"
  //   >
  //     <p className="font-semibold">{carer.name}</p>
  //     <p>{carer.email}</p>
  //     <Button variant="solid" size="sm" className="bg-lite-primary text-white">
  //       Contact {carer.name.split(" ")[0]}
  //     </Button>
  //   </div>
  // );

  //   const handleDeletePatient = () => {
  //     if (!appointment?.id) {
  //       console.error("No carer selected to delete");
  //       return;
  //     }
  //     patientMutate(
  //       { id: appointment.id },
  //       {
  //         onSuccess: (res: any) => {
  //           addToast({
  //             title: "Patient Deleted",
  //             description:
  //               res?.data?.message || "The patient was deleted successfully.",
  //             color: "success",
  //           });
  //           setTimeout(() => {
  //             onClose();
  //           }, 2000);
  //         },
  //         onError: (err: any) => {
  //           addToast({
  //             title: "Delete Failed",
  //             description:
  //               err?.response?.data?.message ||
  //               "Failed to delete patient. Please try again.",
  //             color: "danger",
  //           });
  //         },
  //       }
  //     );
  //   };

  const handleSendEmail = (email: string) => {
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}`;
    const mailtoUrl = `mailto:${email}`;

    // Detect if user is on mobile (where Gmail app can handle mailto:)
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    if (isMobile) {
      //  Mobile → open Gmail/Email app
      window.location.href = mailtoUrl;
    } else {
      // Desktop → open Gmail web compose in new tab
      window.open(gmailUrl, "_blank");
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="2xl">
      <ModalContent className="overflow-hidden rounded-[20px] p-0">
        {/* Header */}
        <div className="flex items-center gap-4 rounded-t-[20px] bg-[#372B53] p-6 text-white">
          <h1 className="text-[24px] font-bold">{appointment?.fullname}</h1>
          <p className="flex items-center gap-2 text-[14px]">
            <HiLocationMarker size={20} color="#F0D71E" />
            {appointment?.address || "Location unknown"}
          </p>
        </div>

        {/* Body */}
        <ModalBody className="space-y-6 p-6">
          {/* Personal Details */}
          <div className="bg-[#FBF9FC] p-4 rounded-[10px]">
            <p className="text-[14px]">Personal Details</p>
            <div className="flex justify-between text-[12px] pt-4">
              <div className="space-y-2 text-gray-600">
                <p>Hospital Email</p>
                <p>Hospital Phone Number</p>
                <p>Hospital Name</p>
              </div>
              <div className="space-y-2 font-semibold text-right">
                <p>{appointment?.hospitalemail || "No email"}</p>
                <p>{appointment?.hospitalmobile || "xxx"}</p>
                <p>{appointment?.hospitalname || "Unknown"}</p>
              </div>
            </div>
          </div>

          <div className="bg-[#FBF9FC] p-4 rounded-[10px]">
            <p className="text-[14px]">Specialist Details</p>
            <div className="flex justify-between text-[12px] pt-4">
              <div className="space-y-2 text-gray-600">
                <p>Specialist Email</p>
                <p>Specialist Phone Number</p>
                <p>Specialist Name</p>
              </div>
              <div className="space-y-2 font-semibold text-right">
                <p>{appointment?.specialistemail || "No email"}</p>
                <p>{appointment?.specialistmobile || "xxx"}</p>
                <p>{appointment?.specialistfullname || "Unknown"}</p>
              </div>
            </div>
          </div>

          <div className="bg-[#FBF9FC] p-4 rounded-[10px]">
            <p className="text-[14px]">Note:</p>

            <textarea
              //   type="text"
              name="note"
              id="note"
              value={appointment?.note || "No note"}
              disabled
              className="w-full h-[100px] text-sm text-gray-600 border border-gray-300 rounded-md p-2"
            />
          </div>

          {/* Members on Elderberry */}
          {/* <div className="bg-[#FBF9FC] p-4 rounded-[10px]">
            <p className="text-[14px]">Members on Elderberry</p>
            <div className="pt-4 space-y-2 text-[12px]">
              {members.map(renderMember)}
            </div>
          </div> */}

          {/* Co-Carers */}
          {/* <div className="bg-[#FBF9FC] p-4 rounded-[10px]">
            <p className="text-[14px]">Co-Carers</p>
            <div className="pt-4 space-y-2 text-[12px]">
              {coCarers.map(renderCoCarer)}
            </div>
          </div> */}

          {/* Action Buttons */}
          <div className="flex justify-center items-center gap-4 pt-2">
            {/* <Button
              variant="solid"
              size="lg"
              disabled={isPending}
              type="submit"
              isLoading={isPending}
              className="w-[190px] h-[50px] text-white font-semibold bg-[#DA0508A1] rounded-[5px]"
              onPress={handleDeletePatient}
            >
              Delete Profile
            </Button> */}
            {/* <Button
              variant="solid"
              size="lg"
              className="w-[190px] h-[50px] text-white font-semibold bg-[#F9AA3B] rounded-[5px]"
              onPress={() => alert("Flag")}
            >
              Flag Profile
            </Button> */}
            <Button
              variant="solid"
              size="lg"
              className="w-[190px] h-[50px] text-white font-semibold bg-[#513A85] rounded-[5px]"
              onPress={() => handleSendEmail(appointment?.hospitalemail)}
            >
              Contact Hospital
            </Button>
          </div>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

export default AppointmentModal;
