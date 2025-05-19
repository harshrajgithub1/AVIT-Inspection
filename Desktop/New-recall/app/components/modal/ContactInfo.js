


"use client";

import "react-responsive-modal/styles.css";
import { Modal } from "react-responsive-modal";
import Image from "next/image";

export default function ContactInfo({ contactInfoModal, onClose }) {
  return (
    <>
      <Modal
        open={contactInfoModal}
        onClose={onClose}
        center
        classNames={{
          modal: "rounded-[20px]",
        }}
      >
        <div className="">

            <div className="flex flex-col gap-10 px-20 pt-5 py-10 rounded-[20px] bg-[#89CEEFE5]">
                <div className="flex flex-col gap-2">
                    <p className="font-bold sm:text-[2rem] text-white">Contact Us</p>
                    <p className="font-medium text-white">Reach out to schedule a new pickup</p>

                </div>

                <div className="flex flex-col gap-[27px]">
                    <div className="flex gap-2">
                        <Image
                        src="/assets/img/material-symbols_call.svg"
                        alt="material-symbols_call"
                        width={28}
                        height={28}
                        />

<span className="font-medium sm:text-[1.5rem] text-[#3C3E3F]">+971-58-588-ZERO (9376)</span>
                    </div>

                    <div className="flex gap-2">
                        <Image
                        src="/assets/img/ic_baseline-email.svg"
                        alt="ic_baseline-email"
                        width={28}
                        height={28}
                        />
<span className="font-medium sm:text-[1.5rem] text-[#3C3E3F]">info@recallearth.ae</span>
                    </div>

                </div>

            </div>
        </div>
      </Modal>
    </>
  );
}
