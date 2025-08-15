import { useState } from "react";
import {
  FaCheck,
  FaExclamationCircle,
  FaPhoneAlt,
  FaRegHeart,
} from "react-icons/fa";
import { FaX } from "react-icons/fa6";
import { healingStages } from "../jsFiles/healingStages";
import { MdGraphicEq } from "react-icons/md";
import { FiAlertTriangle } from "react-icons/fi";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function KnoweledgeSection() {
  const [selectedStage, setSelectedStage] = useState(0);

  const currentStage = healingStages?.[selectedStage];

  return (
    <section id="knowledge" className="py-16 bg-gray-950">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-[700] text-4xl text-foreground mb-4">
            Tattoo Healing Journey
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Follow your tattoo's healing process with our interactive timeline.
            Click on each stage to learn about symptoms, care instructions, and
            what to expect.
          </p>
        </div>

        <div className="mb-12">
          <div className="relative">
            <div className="absolute top-6 left-0 right-0 h-0.5 bg-gray-800">
              <div
                className="h-full bg-[#c09976] transition-all duration-500 ease-out"
                style={{
                  width: `${
                    (selectedStage / (healingStages?.length - 1)) * 100
                  }%`,
                }}
              />
            </div>

            <div className="relative flex justify-between">
              {healingStages?.map((stage, index) => (
                <button
                  key={stage?.id}
                  onClick={() => setSelectedStage(index)}
                  className={`group flex flex-col items-center transition-all duration-300 ${
                    selectedStage === index ? "scale-110" : "hover:scale-105"
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                      selectedStage === index
                        ? "bg-[#c09976] border-[#c09976] text-black"
                        : selectedStage > index
                        ? "bg-[#c09976]/20 border-[#c09976] text-[#c09976]"
                        : "bg-gray-950 border-gray-800 text-gray-400 group-hover:border-[#c09976] group-hover:text-[#c09976]"
                    }`}
                  >
                    {selectedStage > index ? (
                      <FaCheck size={20} />
                    ) : (
                      <span className="font-[500] text-sm">{index + 1}</span>
                    )}
                  </div>

                  <div className="mt-3 text-center">
                    <div
                      className={`font-[500] text-sm transition-colors duration-300 ${
                        selectedStage === index
                          ? "text-[#c09976]"
                          : "text-gray-400"
                      }`}
                    >
                      {stage?.day}
                    </div>
                    <div
                      className={`text-xs mt-1 transition-colors duration-300 ${
                        selectedStage === index ? "text-white" : "text-gray-400"
                      }`}
                    >
                      {stage?.title}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-gray-800 border border-gray-800  rounded-sm overflow-hidden">
          <div className="grid grid-cols-1 items-center lg:grid-cols-2 gap-0">
            <div className="relative h-64 lg:h-auto overflow-hidden">
              <img
                src={currentStage?.image}
                alt={currentStage?.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <div
                  className={`px-3 py-1 rounded-full text-sm font-body font-body-medium ${currentStage?.color}`}
                >
                  {currentStage?.status}
                </div>
              </div>
            </div>

            <div className="p-6 lg:p-8">
              <div className="mb-6">
                <h3 className="font-[700] text-2xl text-white mb-2">
                  {currentStage?.title}
                </h3>
                <p className="text-lg text-gary-400 leading-relaxed">
                  {currentStage?.description}
                </p>
              </div>

              <div className="mb-6">
                <h4 className="font-[700] text-lg text-white mb-3 flex items-center">
                  <MdGraphicEq size={18} className="mr-2 text-[#c09976]" />
                  What to Expect
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {currentStage?.symptoms?.map((symptom, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-[#c09976] rounded-full flex-shrink-0" />
                      <span className="text-sm text-gray-400">{symptom}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-[700] text-lg text-white mb-3 flex items-center">
                  <FaRegHeart size={18} className="mr-2 text-green-400" />
                  Care Instructions
                </h4>
                <div className="space-y-2">
                  {currentStage?.care?.map((instruction, index) => (
                    <div key={index} className="flex items-start space-x-2">
                      <FaCheck
                        size={14}
                        className="text-green-400 mt-0.5 flex-shrink-0"
                      />
                      <span className="text-sm text-gray-400">
                        {instruction}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-[700] text-lg text-foreground mb-3 flex items-center">
                  <FiAlertTriangle size={18} className="mr-2 text-red-400" />
                  Important Warnings
                </h4>
                <div className="space-y-2">
                  {currentStage?.warnings?.map((warning, index) => (
                    <div key={index} className="flex items-start space-x-2">
                      <FaX
                        size={14}
                        className="text-red-400 mt-0.5 flex-shrink-0"
                      />
                      <span className="text-sm text-gray-400">{warning}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-800">
                <button
                  onClick={() =>
                    setSelectedStage(Math.max(0, selectedStage - 1))
                  }
                  disabled={selectedStage === 0}
                  className="flex items-center border border-[#C09976] rounded-[5px] px-[10px] py-[13px] hover:bg-[#C09976] "
                >
                  <ChevronLeft />
                  Previous Stage
                </button>

                <div className="text-center">
                  <span className="text-sm text-gray-400">
                    Stage {selectedStage + 1} of {healingStages?.length}
                  </span>
                </div>

                <button
                  onClick={() =>
                    setSelectedStage(
                      Math.min(healingStages?.length - 1, selectedStage + 1)
                    )
                  }
                  disabled={selectedStage === healingStages?.length - 1}
                  className="flex items-center border border-[#C09976] rounded-[5px] px-[10px] py-[13px] hover:bg-[#C09976] "
                >
                  Next Stage
                  <ChevronRight />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 bg-red-400/10 border border-red-400/20 rounded-sm p-6 text-center">
          <div className="flex items-center justify-center mb-4">
            <FaExclamationCircle size={24} className="text-red-400 mr-2" />
            <h3 className="font-[700] text-lg text-white">
              Signs of Infection
            </h3>
          </div>
          <p className="font-body text-gray-400 mb-4">
            If you experience excessive swelling, pus, red streaking, fever, or
            unusual pain, contact your artist or healthcare provider
            immediately.
          </p>
          <button className="flex items-center mx-auto text-[13px] md:text-[1rem] gap-[10px] ">
            <FaPhoneAlt />
            Emergency Contact: +234 705 122 7904
          </button>
        </div>
      </div>
    </section>
  );
}
