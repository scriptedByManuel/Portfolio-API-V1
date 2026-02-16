const mongoose = require("mongoose");
const slugify = require("slugify");

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, unique: true },
    description: { type: String, required: true },
    tags: { type: [String], required: true },
    category: { type: String, required: true },
    image: { type: String, required: true },
    demo_link: { type: String, required: true },
    github_link: { type: String, required: true },
  },
  { timestamps: true },
);

projectSchema.pre("validate", function () {
  if (!this.isModified("title")) return;
  this.slug = slugify(this.title, {
    replacement: "-",
    remove: /[*+~.()'"!:@]/g,
    lower: true,
    strict: true,
  });
});

const Project = mongoose.model("Project", projectSchema);

module.exports = Project;
