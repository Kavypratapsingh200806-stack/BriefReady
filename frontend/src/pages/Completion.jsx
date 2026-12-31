
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  LoaderCircle,
  Save,
  Sparkles,
  FileText,
} from "lucide-react";
import toast from "react-hot-toast";
import api from "../services/api";

const PROJECTS_KEY = "briefready_active_projects";

// Update a tracked project without affecting other projects.
function updateTrackedProject(analysisId, updates) {
  try {
    const projects = JSON.parse(
      localStorage.getItem(PROJECTS_KEY) || "[]"
    );

    const updatedProjects = projects.map((project) =>
      project.analysisId === analysisId
        ? { ...project, ...updates }
        : project
    );

    localStorage.setItem(
      PROJECTS_KEY,
      JSON.stringify(updatedProjects)
    );
  } catch (error) {
    console.error("Project tracking update error:", error);
  }
}

function Completion() {
  const { analysisId } = useParams();
  const navigate = useNavigate();

  const [completion, setCompletion] = useState(null);
  const [answers, setAnswers] = useState({});
  const [savedAnswers, setSavedAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [finishing, setFinishing] = useState(false);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    const loadCompletion = async () => {
      try {
        let response;

        try {
          response = await api.get(`/completions/${analysisId}`);
        } catch (error) {
          if (error.response?.status !== 404) throw error;

          response = await api.post(
            `/completions/${analysisId}`
          );
        }

        const data = response.data.data.completion;

        setCompletion(data);

        const initialAnswers = {};

        data.items?.forEach((item) => {
          initialAnswers[item._id] = item.answer || "";
        });

        setAnswers(initialAnswers);
        setSavedAnswers(initialAnswers);

        // Keep project status synchronized when the page is reopened.
        if (data.status === "completed") {
          updateTrackedProject(analysisId, {
            status: "completed",
          });
        }
      } catch (error) {
        console.error("Completion loading error:", error);

        toast.error(
          error.response?.data?.message ||
            "Unable to load clarification questions."
        );
      } finally {
        setLoading(false);
      }
    };

    loadCompletion();
  }, [analysisId]);

  const answeredCount = useMemo(() => {
    if (!completion?.items) return 0;

    return completion.items.filter(
      (item) =>
        String(answers[item._id] || "").trim().length > 0
    ).length;
  }, [completion, answers]);

  const totalQuestions = completion?.items?.length || 0;

  const progress =
    totalQuestions > 0
      ? Math.round((answeredCount / totalQuestions) * 100)
      : 0;

  const handleAnswerChange = (itemId, value) => {
    setAnswers((previous) => ({
      ...previous,
      [itemId]: value,
    }));
  };

  const handleSave = async () => {
    if (!completion) return;

    const changedItems = completion.items
      .filter(
        (item) =>
          String(answers[item._id] || "") !==
          String(savedAnswers[item._id] || "")
      )
      .map((item) => {
        const answer = String(
          answers[item._id] || ""
        ).trim();

        return answer
          ? {
              itemId: item._id,
              answer,
              answerStatus: "answered",
            }
          : {
              itemId: item._id,
              answerStatus: "unresolved",
            };
      });

    if (changedItems.length === 0) {
      toast("No changes to save.");
      return;
    }

    try {
      setSaving(true);

      const response = await api.patch(
        `/completions/${analysisId}`,
        { items: changedItems }
      );

      const updatedCompletion =
        response.data.data.completion;

      setCompletion(updatedCompletion);

      const updatedAnswers = {};

      updatedCompletion.items?.forEach((item) => {
        updatedAnswers[item._id] = item.answer || "";
      });

      setAnswers(updatedAnswers);
      setSavedAnswers(updatedAnswers);

      toast.success("Your answers have been saved!");
    } catch (error) {
      console.error("Save answers error:", error);

      toast.error(
        error.response?.data?.message ||
          "Failed to save answers."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleComplete = async () => {
    if (answeredCount !== totalQuestions) {
      toast.error(
        "Please answer all clarification questions first."
      );
      return;
    }

    try {
      setFinishing(true);

      const changedItems = completion.items
        .filter(
          (item) =>
            String(answers[item._id] || "") !==
            String(savedAnswers[item._id] || "")
        )
        .map((item) => ({
          itemId: item._id,
          answer: String(
            answers[item._id] || ""
          ).trim(),
          answerStatus: "answered",
        }));

      if (changedItems.length > 0) {
        await api.patch(`/completions/${analysisId}`, {
          items: changedItems,
        });
      }

      const response = await api.patch(
        `/completions/${analysisId}`,
        { status: "completed" }
      );

      const updatedCompletion =
        response.data.data.completion;

      setCompletion(updatedCompletion);

      const updatedAnswers = {};

      updatedCompletion.items?.forEach((item) => {
        updatedAnswers[item._id] = item.answer || "";
      });

      setAnswers(updatedAnswers);
      setSavedAnswers(updatedAnswers);

      // Update Dashboard tracking.
      updateTrackedProject(analysisId, {
        status: "completed",
        completedAt: new Date().toISOString(),
      });

      toast.success(
        "Clarification completed successfully!"
      );
    } catch (error) {
      console.error("Completion error:", error);

      toast.error(
        error.response?.data?.message ||
          "Unable to complete clarification."
      );
    } finally {
      setFinishing(false);
    }
  };

  // Generate and save the final project brief.
  const handleGenerateBrief = async () => {
    try {
      setGenerating(true);

      const response = await api.post(
        `/completions/${analysisId}/generate-brief`
      );

      const brief = response.data.data.brief;

      if (!brief?._id) {
        throw new Error(
          "The generated brief ID was not returned."
        );
      }

      // Update Dashboard tracking with the generated brief.
      updateTrackedProject(analysisId, {
        status: "brief_generated",
        briefId: brief._id,
        title:
          brief.title || "Untitled Project",
        generatedAt: new Date().toISOString(),
      });

      toast.success(
        "Your project brief has been generated!"
      );

      navigate(`/brief/${brief._id}`);
    } catch (error) {
      console.error("Generate brief error:", error);

      toast.error(
        error.response?.data?.message ||
          error.message ||
          "Unable to generate your project brief."
      );
    } finally {
      setGenerating(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#FAFAF9] gap-3">
        <LoaderCircle
          className="animate-spin text-violet-600"
          size={32}
        />

        <p className="text-sm text-neutral-500">
          Loading clarification questions...
        </p>
      </div>
    );
  }

  if (!completion) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#FAFAF9] px-6">
        <h2 className="text-xl font-semibold text-neutral-900">
          Unable to load clarification
        </h2>

        <p className="text-sm text-neutral-500 mt-2">
          Please return to your project analysis and try again.
        </p>

        <Link
          to="/dashboard"
          className="mt-5 text-violet-600 font-medium"
        >
          Back to dashboard
        </Link>
      </div>
    );
  }

  const isCompleted = completion.status === "completed";

  return (
    <div className="min-h-screen bg-[#FAFAF9] text-neutral-900">
      <header className="border-b border-neutral-200 bg-white">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link
            to="/dashboard"
            className="flex items-center gap-2 font-semibold text-lg"
          >
            <div className="w-8 h-8 rounded-lg bg-violet-600 text-white flex items-center justify-center">
              <Sparkles size={17} />
            </div>

            BriefReady
          </Link>

          <span className="text-sm text-neutral-500">
            Clarification stage
          </span>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-10">
        <Link
          to="/new-brief"
          className="inline-flex items-center gap-2 text-sm text-neutral-500 hover:text-neutral-900 mb-8"
        >
          <ArrowLeft size={16} />
          Back
        </Link>

        <div className="mb-8">
          <div className="flex items-center gap-2 text-violet-600 text-sm font-medium mb-3">
            <ClipboardCheck size={17} />
            PROJECT CLARIFICATION
          </div>

          <h1 className="text-3xl font-semibold tracking-tight">
            Let's complete your project details.
          </h1>

          <p className="text-neutral-500 mt-3 leading-relaxed">
            Answer the questions generated from your project analysis.
            Your responses will help create a more accurate project brief.
          </p>
        </div>

        <section className="bg-white border border-neutral-200 rounded-xl p-5 mb-7">
          <div className="flex justify-between items-center mb-3">
            <div>
              <p className="font-medium text-sm">
                Your progress
              </p>

              <p className="text-xs text-neutral-500 mt-1">
                {answeredCount} of {totalQuestions} questions answered
              </p>
            </div>

            <span className="font-semibold text-violet-600">
              {progress}%
            </span>
          </div>

          <div className="w-full h-2 bg-neutral-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-violet-600 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </section>

        <div className="space-y-5">
          {completion.items?.map((item, index) => {
            const options = Array.isArray(item.options)
              ? item.options.map((option) =>
                  typeof option === "string"
                    ? option
                    : option.label || option.value || ""
                )
              : [];

            const hasOptions = options.length > 0;

            const isAnswered = String(
              answers[item._id] || ""
            ).trim().length > 0;

            return (
              <section
                key={item._id}
                className="bg-white border border-neutral-200 rounded-xl p-6"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-1">
                    {isAnswered ? (
                      <CheckCircle2
                        size={19}
                        className="text-emerald-600"
                      />
                    ) : (
                      <Circle
                        size={19}
                        className="text-neutral-300"
                      />
                    )}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <span className="text-xs font-medium text-neutral-400">
                        QUESTION {String(index + 1).padStart(2, "0")}
                      </span>

                      {item.priority && (
                        <span className="text-xs text-neutral-500 capitalize">
                          {item.priority} priority
                        </span>
                      )}
                    </div>

                    <h3 className="font-medium leading-relaxed">
                      {item.question}
                    </h3>

                    {hasOptions ? (
                      <select
                        value={answers[item._id] || ""}
                        onChange={(event) =>
                          handleAnswerChange(
                            item._id,
                            event.target.value
                          )
                        }
                        disabled={isCompleted}
                        className="w-full mt-5 border border-neutral-200 rounded-lg px-4 py-3 text-sm bg-white outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 disabled:bg-neutral-50"
                      >
                        <option value="">
                          Select an answer
                        </option>

                        {options.map((option, optionIndex) => (
                          <option
                            key={optionIndex}
                            value={option}
                          >
                            {option}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <textarea
                        value={answers[item._id] || ""}
                        onChange={(event) =>
                          handleAnswerChange(
                            item._id,
                            event.target.value
                          )
                        }
                        disabled={isCompleted}
                        maxLength={5000}
                        rows={3}
                        placeholder="Write your answer here..."
                        className="w-full mt-5 border border-neutral-200 rounded-lg px-4 py-3 text-sm resize-y outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 disabled:bg-neutral-50"
                      />
                    )}

                    <div className="text-right text-xs text-neutral-400 mt-2">
                      {String(answers[item._id] || "").length}/5000
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        <section className="mt-7 bg-white border border-neutral-200 rounded-xl p-6">
          {isCompleted ? (
            <div>
              <div className="flex items-center gap-3">
                <CheckCircle2
                  className="text-emerald-600"
                  size={25}
                />

                <div>
                  <h3 className="font-semibold">
                    Clarification completed!
                  </h3>

                  <p className="text-sm text-neutral-500 mt-1">
                    Your answers have been submitted successfully.
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-neutral-100 pt-5">
                <h3 className="font-semibold">
                  Your project brief is ready to generate.
                </h3>

                <p className="text-sm text-neutral-500 mt-2">
                  We'll combine your original request, project analysis,
                  and clarification answers into a structured project brief.
                </p>

                <button
                  onClick={handleGenerateBrief}
                  disabled={generating}
                  className="w-full mt-5 flex items-center justify-center gap-2 bg-violet-600 text-white rounded-lg px-5 py-3 text-sm font-medium hover:bg-violet-700 disabled:opacity-50"
                >
                  {generating ? (
                    <LoaderCircle
                      size={18}
                      className="animate-spin"
                    />
                  ) : (
                    <FileText size={18} />
                  )}

                  {generating
                    ? "Generating your brief..."
                    : "Generate Final Project Brief"}
                </button>
              </div>
            </div>
          ) : (
            <>
              <h3 className="font-semibold">
                Ready to complete?
              </h3>

              <p className="text-sm text-neutral-500 mt-2">
                Save your answers before marking the clarification
                process as completed.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 mt-5">
                <button
                  onClick={handleSave}
                  disabled={saving || finishing}
                  className="flex-1 flex items-center justify-center gap-2 border border-neutral-200 rounded-lg px-5 py-3 text-sm font-medium hover:bg-neutral-50 disabled:opacity-50"
                >
                  {saving ? (
                    <LoaderCircle
                      size={17}
                      className="animate-spin"
                    />
                  ) : (
                    <Save size={17} />
                  )}

                  {saving ? "Saving..." : "Save progress"}
                </button>

                <button
                  onClick={handleComplete}
                  disabled={
                    finishing ||
                    saving ||
                    totalQuestions === 0 ||
                    answeredCount !== totalQuestions
                  }
                  className="flex-1 flex items-center justify-center gap-2 bg-violet-600 text-white rounded-lg px-5 py-3 text-sm font-medium hover:bg-violet-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {finishing ? (
                    <LoaderCircle
                      size={17}
                      className="animate-spin"
                    />
                  ) : (
                    <CheckCircle2 size={17} />
                  )}

                  {finishing
                    ? "Completing..."
                    : "Mark as completed"}
                </button>
              </div>
            </>
          )}
        </section>

        {isCompleted && (
          <button
            onClick={() => navigate("/dashboard")}
            className="w-full mt-4 border border-neutral-200 bg-white text-neutral-700 rounded-lg py-3 text-sm font-medium hover:bg-neutral-50"
          >
            Return to dashboard
          </button>
        )}
      </main>
    </div>
  );
}

export default Completion;
