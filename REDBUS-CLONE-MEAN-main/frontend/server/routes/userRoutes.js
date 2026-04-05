router.put('/language/:id', async (req, res) => {
  const user = await User.findById(req.params.id);
  user.language = req.body.language;
  await user.save();
  res.json(user);
});
