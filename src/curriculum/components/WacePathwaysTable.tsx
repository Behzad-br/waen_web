import { useState } from "react";
import { Table, CheckCircle2, Star, Info, FileSpreadsheet, Image as ImageIcon } from "lucide-react";
import { wacePathwaysTableData, WacePathwayRow } from "../data/curriculumData";

export default function WacePathwaysTable() {
  const [selectedGroup, setSelectedGroup] = useState<string>("all");
  const [showOriginalScan, setShowOriginalScan] = useState<boolean>(false);

  const filteredPathways =
    selectedGroup === "all"
      ? wacePathwaysTableData
      : wacePathwaysTableData.filter((p) => p.group === selectedGroup);

  return (
    <section
      id="wace-pathways-table"
      className="relative py-20 px-6 sm:px-10 lg:px-16 bg-[#FAF9FD] overflow-hidden"
    >
      <div className="cinematic-glow w-[500px] h-[500px] bg-[#EDE5FA]/70 top-0 right-1/4" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-10 border-b border-[#7952C7]/15 pb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EDE5FA] text-[#432A73] text-xs font-bold uppercase tracking-wider mb-3 border border-[#7952C7]/20">
              <FileSpreadsheet className="w-3.5 h-3.5 text-[#7952C7]" />
              Official Curriculum Source Table (Docx Page 7)
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#21182F] tracking-tight">
              WACE Senior Secondary Pathways Matrix
            </h2>
            <p className="text-sm sm:text-base text-[#605274] mt-1 max-w-2xl">
              Authentic subject combinations prescribed for Pre-Medical, Pre-Engineering, Computer Science and Business pathways supporting university and IBCC equivalence.
            </p>
          </div>

          {/* Group Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedGroup("all")}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
                selectedGroup === "all"
                  ? "bg-[#432A73] text-white shadow-sm"
                  : "bg-white text-[#605274] hover:bg-[#EDE5FA] border border-[#7952C7]/20"
              }`}
            >
              All Pathways (4)
            </button>
            {wacePathwaysTableData.map((p) => (
              <button
                key={p.group}
                type="button"
                onClick={() => setSelectedGroup(p.group)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
                  selectedGroup === p.group
                    ? "bg-[#7952C7] text-white shadow-sm"
                    : "bg-white text-[#605274] hover:bg-[#EDE5FA] border border-[#7952C7]/20"
                }`}
              >
                {p.group}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setShowOriginalScan(!showOriginalScan)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold bg-white border border-[#DFBE7A] text-[#432A73] hover:bg-[#FAF6EC] cursor-pointer"
            >
              <ImageIcon className="w-3.5 h-3.5 text-[#DFBE7A]" />
              <span>{showOriginalScan ? "Hide Source Scan" : "View Source Scan"}</span>
            </button>
          </div>
        </div>

        {/* Optional Original Document Scan Toggle */}
        {showOriginalScan && (
          <div className="mb-8 p-6 rounded-3xl bg-white border-2 border-[#DFBE7A]/40 shadow-lg">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#432A73] flex items-center gap-1.5">
                <Info className="w-4 h-4 text-[#DFBE7A]" />
                Primary Source Extract: Embedded Table (Curriculum (2).docx, Page 7)
              </span>
              <button
                type="button"
                onClick={() => setShowOriginalScan(false)}
                className="text-xs font-bold text-[#7952C7] hover:underline"
              >
                Close Scan
              </button>
            </div>
            <div className="rounded-xl overflow-hidden border border-gray-200 max-h-96 overflow-y-auto">
              <img
                src="/assets/wace-pathways-table.png"
                alt="WACE Pathways Table Scan"
                className="w-full object-contain"
              />
            </div>
          </div>
        )}

        {/* Accessible Production HTML Table */}
        <div className="waen-glass-panel rounded-3xl border border-[#7952C7]/20 shadow-xl overflow-hidden bg-white/95">
          <div className="overflow-x-auto waen-custom-scroll">
            <table className="w-full text-left border-collapse min-w-[780px]">
              <thead>
                <tr className="bg-gradient-to-r from-[#432A73] to-[#5A2775] text-white">
                  <th className="py-4 px-6 text-xs font-bold uppercase tracking-wider w-1/4">
                    Academic Pathway
                  </th>
                  <th className="py-4 px-6 text-xs font-bold uppercase tracking-wider w-1/4">
                    Compulsory Subjects (4)
                  </th>
                  <th className="py-4 px-6 text-xs font-bold uppercase tracking-wider w-1/4">
                    Additional Subject Selection (Choose 1)
                  </th>
                  <th className="py-4 px-6 text-xs font-bold uppercase tracking-wider w-1/4">
                    Optional Subject Selection (Choose 1)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#7952C7]/10 text-sm">
                {filteredPathways.map((row: WacePathwayRow) => (
                  <tr
                    key={row.group}
                    className="hover:bg-[#EDE5FA]/20 transition-colors"
                  >
                    {/* Column 1: Academic Pathway Group */}
                    <td className="py-5 px-6 align-top">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span
                          className="w-3 h-3 rounded-full shrink-0"
                          style={{ backgroundColor: row.color }}
                        />
                        <h4 className="font-extrabold text-[#21182F] text-base">
                          {row.title}
                        </h4>
                      </div>
                      <p className="text-xs text-[#605274] leading-relaxed">
                        {row.scope}
                      </p>
                      <span className="inline-block mt-3 px-2.5 py-1 rounded-md bg-[#EDE5FA] text-[11px] font-bold text-[#432A73]">
                        6-Course Selection
                      </span>
                    </td>

                    {/* Column 2: Compulsory Subjects */}
                    <td className="py-5 px-6 align-top">
                      <ul className="space-y-2">
                        {row.compulsory.map((sub, sIdx) => (
                          <li
                            key={sIdx}
                            className="flex items-start gap-2 text-xs sm:text-sm text-[#21182F] font-medium"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                            <span>{sub}</span>
                          </li>
                        ))}
                      </ul>
                    </td>

                    {/* Column 3: Additional Subject Selection */}
                    <td className="py-5 px-6 align-top">
                      <p className="text-xs font-semibold text-[#7952C7] mb-2">
                        {row.additional.rule}
                      </p>
                      <ul className="space-y-1.5">
                        {row.additional.options.map((opt, oIdx) => {
                          const isRec = opt.includes("Recommended");
                          return (
                            <li
                              key={oIdx}
                              className={`text-xs sm:text-sm p-2 rounded-lg flex items-start gap-2 ${
                                isRec
                                  ? "bg-[#EDE5FA] text-[#432A73] font-semibold border border-[#7952C7]/20"
                                  : "text-[#605274]"
                              }`}
                            >
                              {isRec && (
                                <Star className="w-3.5 h-3.5 text-[#DFBE7A] fill-[#DFBE7A] shrink-0 mt-0.5" />
                              )}
                              <span>{opt}</span>
                            </li>
                          );
                        })}
                      </ul>
                    </td>

                    {/* Column 4: Optional Subject Selection */}
                    <td className="py-5 px-6 align-top">
                      <p className="text-xs font-semibold text-[#605274] mb-2">
                        {row.optional.rule}
                      </p>
                      <ul className="space-y-1">
                        {row.optional.options.map((opt, optIdx) => (
                          <li
                            key={optIdx}
                            className="text-xs text-[#605274] flex items-center gap-1.5 py-0.5"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#7952C7]/40 shrink-0" />
                            <span>{opt}</span>
                          </li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Table Footer Guidance */}
          <div className="p-4 bg-[#F8F5FC] border-t border-[#7952C7]/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#605274]">
            <span className="flex items-center gap-2">
              <Star className="w-3.5 h-3.5 text-[#DFBE7A] fill-[#DFBE7A]" />
              Indicates recommended subject sequence for maximum university prerequisite alignment.
            </span>
            <span className="font-semibold text-[#432A73]">
              Authentic SCSA / IBCC Harmonised Framework
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
