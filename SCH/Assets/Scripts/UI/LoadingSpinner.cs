using UnityEngine;
using UnityEngine.UI;
using UnityEngine.SceneManagement;
using System.Collections;

public class FakeLoadingSpinner : MonoBehaviour
{
    public Image spinnerFillImage;
    public float loadingTime = 3f;
    private float currentTime = 0f;

    void Start()
    {
        StartCoroutine(FakeLoadingCoroutine());
    }

    IEnumerator FakeLoadingCoroutine()
    {
        spinnerFillImage.fillAmount = 0f;
        currentTime = 0f;

        while (currentTime < loadingTime)
        {
            currentTime += Time.deltaTime;
            spinnerFillImage.fillAmount = Mathf.Clamp01(currentTime / loadingTime);
            yield return null;
        }

        yield return new WaitForSeconds(1f);

        SceneManager.LoadScene("AuthMenu");
    }
}
