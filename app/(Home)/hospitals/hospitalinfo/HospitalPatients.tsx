import React from "react";
import { Button } from "@heroui/button";
import { cn } from "@/lib/utils";
import { Modal, ModalContent, ModalBody } from "@heroui/modal";
import { HiLocationMarker } from "react-icons/hi";
import { useDeletePatient } from "@/hooks/hospital";
import { addToast } from "@heroui/toast";

interface PatientModalProps {
  patient: any;
  isOpen: boolean;
  onClose: () => void;
}

const HospitalPatients: React.FC<PatientModalProps> = ({
  patient,
  isOpen,
  onClose,
}) => {
  const { isPending, patientMutate } = useDeletePatient();
 

  const handleDeletePatient = () => {
    if (!patient?.id) {
      console.error("No carer selected to delete");
      return;
    }
    patientMutate(
      { id: patient.id },
      {
        onSuccess: (res: any) => {
          addToast({
            title: "Patient Deleted",
            description:
              res?.data?.message || "The patient was deleted successfully.",
            color: "success",
          });
          setTimeout(() => {
            onClose();
          }, 2000);
        },
        onError: (err: any) => {
          addToast({
            title: "Delete Failed",
            description:
              err?.response?.data?.message ||
              "Failed to delete patient. Please try again.",
            color: "danger",
          });
        },
      }
    );
  };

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
          <h1 className="text-[24px] font-bold">{patient?.fullname}</h1>
          <p className="flex items-center gap-2 text-[14px]">
            <HiLocationMarker size={20} color="#F0D71E" />
            {patient?.address || "Location unknown"}
          </p>
        </div>

        {/* Body */}
        <ModalBody className="space-y-6 p-6">
          {/* Personal Details */}
          <div className="bg-[#FBF9FC] p-4 rounded-[10px]">
            <p className="text-[14px]">Personal Details</p>
            <div className="flex justify-between text-[12px] pt-4">
              <div className="space-y-2 text-gray-600">
                <p>Email</p>
                <p>Phone Number</p>
                <p>Address</p>
              </div>
              <div className="space-y-2 font-semibold text-right">
                <p>{patient?.email || "No email"}</p>
                <p>{patient?.mobile || "09012345678"}</p>
                <p>{patient?.address || "Location unknown"}</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-center items-center gap-4 pt-2">
            <Button
              variant="solid"
              size="lg"
              disabled={isPending}
              type="submit"
              isLoading={isPending}
              className="w-[190px] h-[50px] text-white font-semibold bg-[#DA0508A1] rounded-[5px]"
              onPress={handleDeletePatient}
            >
              Delete Profile
            </Button>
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
              onPress={() => handleSendEmail(patient?.email)}
            >
              Contact {patient?.fullname}
            </Button>
          </div>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

export default HospitalPatients;