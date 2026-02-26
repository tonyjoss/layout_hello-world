report({
  "testSuite": "BackstopJS",
  "tests": [
    {
      "pair": {
        "reference": "..\\bitmaps_reference\\Entire_document.png",
        "test": "..\\bitmaps_test\\20260225-205824\\Entire_document.png",
        "selector": "document",
        "fileName": "Entire_document.png",
        "label": "Entire document",
        "requireSameDimensions": false,
        "misMatchThreshold": 1,
        "url": "http://localhost:3001/index.html",
        "referenceUrl": "https://mate-academy.github.io/layout_solutions/hello-world/",
        "expect": 0,
        "viewportLabel": "custom-size",
        "diff": {
          "isSameDimensions": false,
          "dimensionDifference": {
            "width": 0,
            "height": -67
          },
          "rawMisMatchPercentage": 5.858974358974359,
          "misMatchPercentage": "5.86",
          "analysisTime": 3
        },
        "diffImage": "..\\bitmaps_test\\20260225-205824\\failed_diff_Entire_document.png"
      },
      "status": "fail"
    }
  ]
});