<script lang="ts">

import { initMuPDFWebViewer } from 'mupdf-webviewer'

export default {
  mounted() {
    // DOM is ready, refs are available
    const viewer = this.$refs.viewer;
    this.init();
  },
  
  methods: {
    init() {
        let key = "YOUR_LICENSE_KEY";

        initMuPDFWebViewer('#viewer', '/sample.pdf', {
            libraryPath: 'lib',
            licenseKey: key,
        })
        .then(mupdf => {
            /* Returns a mupdfwv.MuPDFWebViewer object for our API access */
            mupdf.toast.show({ type: 'success', content: 'Opened' });
        })
        .catch(err => {
            /* Error handling */
            console.log(err);
        });

    }
  }
}

</script>

<template>
    <div id="viewer">Viewer</div>
</template>
