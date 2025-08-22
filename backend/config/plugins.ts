export default () => ({
  // Disable content-releases for now to avoid build issues
  'content-releases': {
    enabled: false,
  },
  // Ensure users-permissions is properly configured
  'users-permissions': {
    enabled: true,
  },
});
