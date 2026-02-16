const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const adminSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true, select: false },
  },
  { timestamps: true },
);

adminSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  const salt = await bcrypt.genSalt(10);
  const hashPassword = await bcrypt.hash(this.password, salt);
  this.password = hashPassword;
});

adminSchema.statics.register = async function(email, password){
    const existingAdmin = await this.findOne({ email });
    if (existingAdmin) {
      throw new Error("Admin already exists");
    }
    const admin = await this.create({ email, password});
    return admin;
}

adminSchema.statics.login = async function(email, password) {
  const admin = await this.findOne({ email }).select("+password");
  if (!admin) {
    throw new Error("Admin not found");
  }
  const isMatch = await bcrypt.compare(password, admin.password);
  if (!isMatch) {
    throw new Error("Invalid password");
  }
  return admin;
}


const Admin = mongoose.model("Admin", adminSchema);

module.exports = Admin;